# Roadmap

## Phase 0 — Repository foundation
- [x] Public repository verified.
- [x] Initial architecture and security documentation.
- [x] eve agent instructions and first capability registry tool.
- [ ] Install and typecheck the project in a Node 24 environment.

## Phase 1 — Agent runtime
- [ ] Validate the eve CLI scaffold against the current package release.
- [ ] Add the web chat/API interaction surface.
- [ ] Add specialist subagents for modeling, topology, materials, rigging, animation, and QA.
- [ ] Add structured job planning and approval gates.
- [ ] Add automated evaluation suites.

## Phase 2 — Cloud compute
- [ ] Define authenticated GPU worker API.
- [ ] Implement worker health, queue, status, cancellation, and result retrieval.
- [ ] Add Blender worker image and deterministic background execution.
- [ ] Add object storage for generated artifacts.

## Phase 3 — 3D engines
- [ ] Integrate one text/image-to-3D engine behind the adapter contract.
- [ ] Integrate a second engine for fallback and comparison.
- [ ] Add texture/material workflows.
- [ ] Add mesh inspection and automated validation.

## Phase 4 — Evolution system
- [ ] Add model and repository discovery with source provenance.
- [ ] Generate skill proposals in isolated branches.
- [ ] Run security, license, compatibility, and quality checks.
- [ ] Promote only evaluated and approved skills/adapters.

## Phase 5 — Production
- [ ] Add authentication, quotas, cost controls, observability, and backups.
- [ ] Add user asset library and project management.
- [ ] Run end-to-end tests with real GPU workers.
- [ ] Publish deployment and operations runbooks.

A checklist item is complete only when its implementation and evidence are committed.
