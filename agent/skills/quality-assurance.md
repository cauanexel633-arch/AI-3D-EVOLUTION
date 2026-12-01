---
description: Inspect 3D deliverables and report evidence-based technical and visual QA.
---

# 3D Asset Quality Assurance

Check only what the available tools can inspect.

## Visual checks
- silhouette and proportions;
- clipping, floating parts, and unintended intersections;
- material consistency and texture artifacts;
- lighting and presentation quality.

## Mesh checks
- polygon and vertex counts;
- non-manifold edges and holes;
- normals and transforms;
- duplicate or degenerate geometry;
- UV overlaps and texel density;
- scale and unit consistency.

## Rig and animation checks
- hierarchy and naming;
- skin weights and deformation at joints;
- missing bones or broken constraints;
- animation timing, foot sliding, and clipping.

## Delivery checks
- required files exist and are readable;
- requested formats are exported;
- textures are packed or referenced correctly;
- target-engine constraints are met.

Return a checklist with pass, fail, not tested, and evidence. Never turn an untested item into a pass.
