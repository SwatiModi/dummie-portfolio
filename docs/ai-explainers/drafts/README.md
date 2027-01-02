# Technical visual drafts — revision 2

Unpublished layout/content drafts, not finished teaching material. Revised from basic comparisons into mechanism-first explanations with tensor shapes, memory accounting, and worked calculations. Each topic includes a visual board and a detailed companion article.

## 01 — Request path: running a model on a GPU

- Preview: `01-cpu-vs-gpu.svg`
- Editable board: `01-cpu-vs-gpu.excalidraw`
- Companion article: `01-cpu-vs-gpu.md`
- Question: what happens to one text-generation request when the model runs on a GPU?
- Covers: resident model weights, CPU-side tokenization and scheduling, GPU inputs, prefill, logits and sampling, cached decoding, detokenization, streaming, and latency boundaries.
- Main idea: follow the execution path while distinguishing CPU work, host RAM, GPU computation, and VRAM state.
- Caveat: illustrates one discrete-GPU decoder-only serving setup, not a mandatory implementation; sampling placement and transfer paths vary.
- Historical `01-cpu-vs-gpu` filenames are retained to preserve draft links. The broader hardware-performance topic belongs later in the collection.

## 02 — RAM vs VRAM

- Preview: `02-ram-vs-vram.svg`
- Editable board: `02-ram-vs-vram.excalidraw`
- Companion article: `02-ram-vs-vram.md`
- Question: why can inference run out of memory even when the weights fit?
- Covers: the loading path, weights vs KV cache vs working buffers, KV-cache derivation, GQA, concurrency/context scaling, GB vs GiB, and a worked memory budget.
- Main idea: calculate each allocation and apply the fix to the actual bottleneck.
- Caveat: arrows illustrate loading/access, not a mandatory copy sequence. Unified memory, CPU inference, memory mapping, direct storage, and offloading need separate treatment. Training additionally needs gradients and optimizer state. Weights that remain in GPU memory still require memory reads during computation; caching/reuse varies by execution strategy.

## Viewing and editing

Open SVG files in a browser for previews. Open https://excalidraw.com and import an `.excalidraw` file to edit text, shapes, and arrows. SVG previews are generated separately; edits in Excalidraw do not automatically update them. Export a new SVG from Excalidraw after editing.

The boards use Excalidraw's hand-drawn font setting. SVG preview fonts depend on what is installed locally, so lettering may differ.

## Sources for the next editorial pass

- NVIDIA CUDA Programming Guide: https://docs.nvidia.com/cuda/cuda-programming-guide/
- PyTorch CUDA semantics and memory management: https://docs.pytorch.org/docs/stable/notes/cuda.html
- Hugging Face KV-cache explanation: https://huggingface.co/docs/transformers/cache_explanation

Before publication: verify terminology against current references, review diagrams for mobile legibility, and add a small measured example. The worked examples are explicitly labeled analytical estimates, not hardware benchmarks or performance promises. Companion articles provide assumptions, caveats, and experiment suggestions.
