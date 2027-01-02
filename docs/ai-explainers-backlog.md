# AI visual explainers — topic backlog

Planning notes, not published site content. Intended home: a collection within Notes.

## Approach

Short visual explanations of one question at a time, from hardware fundamentals to running and adapting models. Use concrete examples, annotated diagrams, small experiments, sources, and caveats. Follow the data and explain where it lives, what computes on it, and what limits performance.

## Foundations

- CPU vs GPU: what each does, parallelism, and when each is useful.
- Storage vs RAM vs GPU memory (VRAM): what lives where during model loading, training, and inference.
- Follow one model request from disk to output, including CPU-only and shared/unified-memory variations.
- Compute vs memory bandwidth vs memory capacity: different bottlenecks, different fixes.
- Tensors, model weights, activations, tokens, and intermediate results.
- Forward passes, loss, gradients, backpropagation, and optimizer state.
- Prefill vs decoding, KV caches, and why prompt processing differs from token generation.

## GPU architecture, performance, and compatibility

- Which GPU properties matter for model speed and flexibility: capacity, bandwidth, compute throughput, precision support, interconnects, and software/kernel compatibility.
- CUDA cores, Tensor Cores, streaming multiprocessors, occupancy, and supported operations: useful mental models without drowning in architecture details.
- What `sm_80` and `sm_120` mean: compute capability, compilation targets, native kernels vs PTX/JIT, and why a package or kernel may not work on a newer GPU.
- GPU memory bandwidth: laptop integrated/discrete GPUs vs datacenter GPUs; compare actual hardware configurations rather than treating laptops as one category.
- How bandwidth affects tokens/sec: bytes moved per decode step, effective bandwidth, batch size, quantization, and when compute or other overhead dominates.
- GPU memory accounting: weights, KV cache, activations, runtime overhead, and fragmentation.
- MIG on NVIDIA A100: partitioning one physical GPU into isolated GPU instances; memory/compute allocation, supported profiles, and serving trade-offs. Explain that instances partition resources rather than each receiving the full GPU.

## Quantization

- Quantization fundamentals: reduced precision, scales, zero points, group size, rounding, and accuracy trade-offs.
- Separate numeric representations (INT8, INT4, FP8, FP4, NF4) from quantization methods (GPTQ, AWQ), file/container formats (GGUF), and runtime/kernel support.
- Weight-only vs weight-and-activation quantization; KV-cache quantization.
- NVFP4: representation and scaling, hardware support, calibration, quality, memory savings, and actual speedups vs theoretical throughput.
- How to choose a quantized model for a particular GPU and serving stack.
- Why smaller weights do not automatically mean faster inference.

## Fine-tuning and adapter merging

- LoRA fundamentals: what the adapter contains and how it changes the base model.
- Applying an adapter at runtime vs merging it into base-model weights.
- Merging multiple LoRA adapters: linear/task arithmetic, TIES, DARE, and other methods where relevant.
- Explain weighting, conflicting updates, rank/shape compatibility, and the distinction between merging adapter matrices and their resulting weight updates.
- How to evaluate a merge: held-out tasks, regressions, task interference, and comparison with individual adapters.
- Quantized base models and adapter merging: precision requirements and when dequantization/requantization is necessary.

## Optimization, preferences, and reinforcement learning

- DPO (Direct Preference Optimization): preference pairs, reference policies, and the objective's relationship to RL-based preference optimization.
- DPO vs triplet loss: compare relative-ranking intuition, then distinguish policy log-probabilities/reference correction from embedding distances and margins. Do not imply they are interchangeable.
- DRPO / RL: user-requested topic; confirm the exact paper or expansion of DRPO before researching. Do not silently substitute GRPO or another similarly named algorithm.
- GEPA: reflective prompt optimization using feedback and a Pareto-based search; confirm the intended paper/version. Distinguish prompt/program optimization from updating model weights with RL.
- Compare these approaches by what is optimized, required feedback/data, compute cost, and evaluation setup—not just benchmark scores.

## Inference and serving

- Continuous batching in vLLM: request scheduling at generation-step boundaries, admitting new requests as others finish, and comparison with static batching.
- Throughput vs latency: time to first token, inter-token latency, end-to-end latency, and aggregate vs per-request tokens/sec.
- PagedAttention and KV-cache allocation: how memory management enables more concurrent requests.
- Chunked prefill and scheduling trade-offs between long prompts and active decoding requests.
- GPU utilization vs useful throughput: why a busy GPU is not necessarily an efficient service.

## Suggested first collection

1. CPU vs GPU.
2. RAM vs VRAM: where does a model live?
3. Why a model fits in memory but still runs slowly.
4. Memory bandwidth and tokens/sec.
5. Prefill, decoding, and the KV cache.
6. Quantization: smaller models, different trade-offs.
7. Continuous batching: how model servers share a GPU.

## Explainer checklist

- One clear question and a concrete example.
- Diagram with labeled data movement and memory locations.
- Assumptions, hardware/software versions, and units for calculations.
- A small measurement or reproducible experiment when useful.
- Common misconception and practical implications.
- Primary sources and limitations; distinguish measured results from intuition.
