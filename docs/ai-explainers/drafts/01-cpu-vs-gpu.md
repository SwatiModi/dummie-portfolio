# What happens to a request when a model runs on a GPU?

**Status:** first-topic technical draft. The historical filename is retained so existing draft links still work. Visual: `01-cpu-vs-gpu.svg`; editable board: `01-cpu-vs-gpu.excalidraw`.

## Scope

Follow one text-generation request through a decoder-only transformer served on one discrete GPU. Assume the model is already loaded, the request is accepted, and there is no reusable prefix cache. This is a common path, not a specification for every runtime. Multi-GPU execution, offloading, multimodal inputs, speculative decoding, and unified-memory hardware need separate explainers.

## Before any request: load the model

The serving process reads a checkpoint from storage and places model weights in GPU memory. A common loading path stages data through system RAM; loaders can use other strategies. The runtime also initializes its GPU context, kernels, and memory pools.

Weights normally stay resident across requests. Sending a new prompt does **not** normally reload the full model from disk. Warm-up and compilation can make startup or first-request latency different from steady state.

## 1. CPU-side request handling

A server receives the request and validates generation settings. For a chat model, it normally applies the model's chat template, adding role delimiters and other special tokens.

A tokenizer converts text into integer token IDs. Tokens are not necessarily words: a word may split into several tokens, and spaces/punctuation can affect tokenization. In this common path, request parsing and tokenization execute on the CPU, using system RAM.

The server checks limits and schedules the request. Under load, queue time can contribute significantly to latency before GPU execution begins.

## 2. Prepare inputs on the GPU

The runtime prepares token IDs and the metadata the model needs, such as positions, sequence lengths, or attention/block metadata. It places required input tensors in GPU-accessible memory. Exact layouts and which metadata remain on the host depend on the backend.

For a single prompt of P tokens, token IDs might have shape `[1, P]`. They are integers, not embeddings. If there are 1,000 int64 token IDs, the IDs alone occupy 8,000 bytes—not gigabytes. Other metadata and transfers still matter, especially for small operations.

The CPU runtime launches or replays GPU work. GPU kernels perform the actual device-side operations; the CPU does not calculate every model layer and send its answer to the GPU.

## 3. Prefill: process the prompt

The model looks up embeddings for the token IDs and runs transformer layers. A typical layer includes normalization, attention, residual connections, and a feed-forward/MLP block. Details and ordering depend on the architecture.

For one layer, a simplified attention calculation is:

```text
Q = H Wq
K = H Wk
V = H Wv
attention output = softmax(Q K^T / sqrt(d) + causal mask) V
```

Position information, often rotary embeddings, is applied according to the model. Production attention kernels may fuse operations and avoid materializing the full attention-score matrix; the equation describes the operation, not the literal allocation strategy.

Prefill processes the known prompt token positions with causal attention. It stores keys and values in the KV cache in GPU memory for reuse during generation. It also produces hidden states from which the output head obtains vocabulary scores, called logits. For next-token generation, the last prompt position's logits are the relevant ones; runtimes need not compute or retain all positions' vocabulary logits.

**What lives in VRAM here?** Resident weights, prompt-related activations/workspaces, and an expanding KV cache. Intermediate activations are not all retained indefinitely during inference; runtimes reuse or release buffers.

## 4. Choose the first generated token

A logits vector contains one score per vocabulary entry. Generation rules modify or filter those scores as configured: temperature, top-k/top-p, repetition rules, and constrained decoding are examples. Greedy decoding chooses the highest-scoring allowed token; sampling draws a token from the configured distribution.

Sampling can execute on the GPU or CPU depending on the stack. Do not label it universally CPU-side. The first selected token can be returned without another full prompt pass.

## 5. Decode: repeat with the growing cache

Feed the newly selected token back into the model. For an ordinary non-speculative decode step, each sequence contributes one new input token.

For each transformer layer, the model computes the new token's query, key, and value, attends to the cached keys/values plus the current token, and appends the new key/value to the cache. It does not rerun every previous token's full transformer computation.

The next logits produce the next token, then the loop repeats until an end token, a token budget, cancellation, or another stopping rule ends the request.

The weights remain in VRAM, but kernels still read them during successive steps. The KV cache also adds memory traffic and grows with retained context. “Already on the GPU” does not mean “free to access.”

## 6. Detokenize and stream the response

The server obtains generated token IDs, incrementally converts them into text, and streams chunks to the client. This CPU-side path can involve small device-to-host transfers and synchronization, depending on where sampling and stopping logic run.

One token need not map to one visible word or one network chunk. Partial byte sequences and application buffering can delay display. Prompt processing and each subsequent decode step have different computational behavior.

## Trace the resources

| Resource | Role in this request |
| --- | --- |
| CPU | Request handling, common tokenization path, scheduling, launching GPU work, detokenization, networking |
| System RAM | Server state, text, host input/output buffers, CPU-side metadata |
| GPU memory / VRAM | Model weights, device input tensors, KV cache, activations, workspaces |
| GPU compute | Embedding operations, transformer kernels, output projection, and potentially sampling |
| Disk | Initial checkpoint loading; usually not on every decode step |

## The latency picture

```text
time to first visible output includes:
network + queueing + preparation + prefill + first-token selection + output delivery

later output intervals include:
decode scheduling + model step + token selection + output delivery
```

These are explanatory decompositions, not strict timing equations: stages can overlap, be batched with other requests, or use different measurement boundaries. Server TTFT and client-visible TTFT are not necessarily the same.

Prefill often offers more parallel work across prompt positions. Small-batch decode is often limited by memory traffic. Neither characterization is universal; batch size, context length, architecture, precision, and kernels change the bottleneck.

## Three misconceptions to explicitly correct

1. **“The model moves to the GPU for each request.”** Normally it stays loaded; inputs and working state change.
2. **“Every generated token requires processing the whole prompt again.”** A KV cache reuses earlier attention state, though attending to that cache still costs work.
3. **“The GPU sends words directly to my browser.”** Model outputs are token scores/IDs; the serving stack converts and delivers text.

## Sources for editorial verification

- Hugging Face generation strategies: https://huggingface.co/docs/transformers/generation_strategies
- Hugging Face KV-cache explanation: https://huggingface.co/docs/transformers/cache_explanation
- Hugging Face chat templates: https://huggingface.co/docs/transformers/chat_templating
- NVIDIA CUDA Programming Guide: https://docs.nvidia.com/cuda/cuda-programming-guide/

Before publishing: verify current documentation, choose a concrete model/runtime, and instrument one request. The diagram intentionally illustrates the execution path rather than claiming measured timings or one mandatory implementation.
