# Architecture

## Design

AI 3D EVOLUTION is split into a control plane and a compute plane.

### Control plane

- **eve agent runtime:** durable sessions, tools, skills, subagents, and evaluation workflows.
- **Vercel:** agent HTTP service and application hosting.
- **Model gateway:** route language/reasoning tasks across supported providers.
- **Registry:** metadata and readiness for engines, models, skills, workers, and licenses.
- **Persistence:** job metadata, session references, audit events, and evaluation records.

### Compute plane

- **GPU workers:** run image-to-3D, text-to-3D, texture, and other GPU-heavy inference.
- **Blender workers:** execute deterministic scene construction, geometry processing, rendering, and export.
- **Object storage:** store source images, blend files, meshes, textures, renders, and exports.

Heavy inference must not run inside ordinary Vercel request handlers. The control plane submits an authenticated job to a worker, records its state, and retrieves results through object storage.

## Job lifecycle

`draft -> validated -> queued -> running -> validating -> succeeded | failed | cancelled`

Each job should record:
- request and normalized brief;
- selected engine, model, and exact version;
- provider and worker image/version;
- parameters and seed when supported;
- timestamps, status transitions, and error summary;
- artifact references and validation results;
- estimated and actual resource usage when available.

## Engine adapter contract

Each adapter should expose:
- `capabilities()`: supported inputs, outputs, operations, and constraints;
- `health()`: worker and model readiness;
- `estimate()`: estimate resource needs only when backed by provider data;
- `submit(job)`: submit an authenticated, idempotent job;
- `status(jobId)`: retrieve state;
- `cancel(jobId)`: cancel where supported;
- `result(jobId)`: return artifact references and validation metadata.

## Evolution loop

1. Discover public documentation, repositories, models, and skills.
2. Record provenance, version, license, and security notes.
3. Propose a reusable skill or adapter in a review branch.
4. Run static checks and isolated sandbox tests.
5. Evaluate on a fixed benchmark set.
6. Compare with the current baseline.
7. Require approval before production activation.

The system may improve its procedures and tool catalog; it does not silently retrain model weights or rewrite its own production policies.
