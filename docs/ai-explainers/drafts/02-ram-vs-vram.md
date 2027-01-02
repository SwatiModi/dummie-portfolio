# The model fits. Why am I out of memory?

**Status:** technical content draft; accompanying visual: `02-ram-vs-vram.svg`. Memory calculations are illustrative, not runtime measurements.

## Storage, memory, compute

These are different categories:

- **SSD/disk:** persistent checkpoint files.
- **System RAM:** host-accessible working memory, including application state, tokenized inputs, loading buffers, and possibly model weights.
- **GPU memory / VRAM:** device memory holding weights and working state for GPU execution. Discrete GPUs may use GDDR or HBM; neither is the same thing as on-chip registers, shared memory, or cache.
- **CPU/GPU compute:** execution resources that operate on data, not storage capacities.

On a common discrete-GPU setup, loading may involve disk -> RAM -> GPU memory. This is a mental model, not a mandatory sequence of complete copies. Memory mapping, streaming loaders, pinned buffers, direct-storage paths, and offloading change the details.

Unified-memory machines can share physical memory between CPU and GPU. NVIDIA Unified Memory is also a programming/memory-management mechanism; it does not mean every discrete GPU physically shares RAM with the CPU. These need a separate explainer.

## The inference memory budget

```text
device memory required ~ weights
                       + KV cache
                       + activations and temporary workspaces
                       + runtime / allocator overhead
```

The actual peak depends on execution phase, backend, allocation strategy, concurrency, and model configuration. Prefill can have a different peak from decoding.

### Weights

A rough unquantized estimate is `parameters * bytes per parameter`. A dense 7B model with FP16 weights is about 14 billion bytes: 14 GB or 13.04 GiB.

This excludes buffers and metadata. Quantization adds scales and possibly zero points and other metadata, so “4-bit” does not mean every model allocation is exactly half a byte per parameter. Some tensors may retain higher precision.

Weights are generally shared across requests using the same model instance. More requests do not normally require an independent full model copy. Replicas and parallel execution strategies change this.

### KV cache

Autoregressive attention reuses keys and values for earlier tokens rather than recomputing all earlier token states on every decode step. This cache consumes memory as prompts and generated sequences grow.

For a full-attention decoder with the same KV layout at every layer:

```text
KV bytes = 2 * L * Hkv * Dhead * bytes_per_element * sum(T_i)
```

- `2`: keys and values.
- `L`: number of attention layers.
- `Hkv`: KV heads, not necessarily query heads.
- `Dhead`: dimension of each head.
- `T_i`: cached tokens for sequence i, including prompt and generated tokens retained in the cache.

For B equal-length sequences of T tokens, `sum(T_i) = B*T`.

This is logical tensor storage, not necessarily allocated memory. Block granularity, padding, sharing, speculative decoding, cache precision/metadata, and runtime policies change allocation. Sliding-window and hybrid architectures need layer-specific accounting.

## Worked KV example

Assume 32 layers, 8 KV heads, head dimension 128, FP16 keys and values:

```text
per cached token = 2 * 32 * 8 * 128 * 2
                 = 131,072 bytes
                 = 128 KiB

one sequence at 4,096 tokens = 128 KiB * 4,096 = 512 MiB
8 such sequences            = 4 GiB
```

This configuration illustrates grouped-query attention (GQA). If KV-head count were 32 instead of 8, the cache would be four times larger, with other dimensions unchanged. Do not substitute query-head count when calculating a GQA model's KV cache.

Pairing this illustrative cache layout with a 7B FP16 model gives:

```text
weights                     ~ 13.04 GiB
KV for eight 4K sequences    =  4.00 GiB
subtotal                    ~ 17.04 GiB
```

That exceeds a 16 GiB device before activations, runtime state, or temporary allocations. It is not a claim about a particular named model.

## Fix the allocation that is actually growing

| Change | Primarily affects | Trade-off / caveat |
| --- | --- | --- |
| Quantize weights | Weight storage and weight-read traffic | Kernel support, metadata, quality, and speed vary |
| Reduce active sequences | KV cache and working buffers | Lower concurrency and possibly throughput |
| Reduce retained context | KV cache | Less context available; model/runtime support matters |
| Quantize KV cache | Bytes per cached element | Accuracy, scaling metadata, and kernel support |
| Enable supported prefix sharing | Repeated prefix blocks | Benefit depends on shared input prefixes |
| Offload weights or cache | Device-memory residency | Transfers can become the bottleneck |

Weight quantization does not automatically quantize the KV cache. Paged allocation improves cache management but does not make the actual attention state free.

## Training is another budget

Training additionally needs gradients, saved activations, and optimizer state. One illustrative mixed-precision Adam setup stores:

```text
FP16 model weights       2 bytes/parameter
FP16 gradients           2 bytes/parameter
FP32 master weights      4 bytes/parameter
FP32 Adam moments        8 bytes/parameter
subtotal                16 bytes/parameter
```

For 7B parameters that is 112 GB before activations and temporary buffers. This is not universal: gradient precision, optimizer implementation, sharding, checkpointing, and adapter-only training substantially change it.

## Suggested experiment

At fixed model, weight precision, and runtime, sweep context length and concurrency. Compare predicted KV growth with measured allocated/reserved memory. Record whether the runtime eagerly reserves a cache pool; a reserved pool can hide incremental cache growth in process-level memory readings.

Distinguish PyTorch tensor-allocated memory, allocator-reserved memory, and total device usage. They answer different questions.

## References for editorial verification

- PyTorch CUDA memory management: https://docs.pytorch.org/docs/stable/notes/cuda.html#cuda-memory-management
- Hugging Face KV-cache explanation: https://huggingface.co/docs/transformers/cache_explanation
- Efficient Memory Management for Large Language Model Serving with PagedAttention — Kwon et al., 2023. https://arxiv.org/abs/2309.06180
- GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints — Ainslie et al., 2023. https://arxiv.org/abs/2305.13245

Before publication: verify links and current runtime behavior, add an actual model configuration and a reproducible measurement, and label measured versus estimated quantities.
