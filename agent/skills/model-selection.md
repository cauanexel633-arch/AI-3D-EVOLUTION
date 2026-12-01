---
description: Select a model or engine using capability, quality, license, hardware, and cost evidence.
---

# Model and Engine Selection

For each task, compare candidates using:

- Input modality: text, image, mesh, scene, audio, or motion.
- Output modality and editable deliverables.
- Geometry quality, topology, UV, texture, rigging, and animation support.
- License and commercial-use restrictions.
- VRAM, RAM, CUDA/runtime, and operating-system requirements.
- Inference latency, queue time, throughput, and measured cost.
- API stability, versioning, and reproducibility.
- Benchmark evidence on tasks similar to the user's brief.

Prefer a model that demonstrably fits the requested task, not the newest model by name alone. Keep a fallback provider when possible. Do not invent a free tier, price, benchmark, or compatibility claim.

If no candidate is deployed, return a ranked evaluation plan and mark execution as unavailable.
