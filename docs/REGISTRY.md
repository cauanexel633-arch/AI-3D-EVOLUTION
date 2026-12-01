# Registry Schema

The registry is the source of truth for model and engine readiness. A catalog entry is not proof that a model is deployed.

Recommended fields:

| Field | Meaning |
|---|---|
| id | Stable internal identifier |
| displayName | Human-readable name |
| category | text-to-3d, image-to-3d, reconstruction, sculpt, texture, rig, animation, dcc |
| provider | Hosting or inference provider |
| sourceUrl | Official repository or documentation |
| modelVersion | Immutable release, tag, or commit |
| license | SPDX identifier or documented license text |
| inputs / outputs | Supported modalities and formats |
| hardware | Verified runtime and GPU requirements |
| status | discovered, reviewed, tested, deployed, disabled |
| benchmark | Test suite and measured results |
| cost | Provider-reported price or unknown |
| lastVerifiedAt | Timestamp of last health/compatibility verification |

## Status meanings

- **discovered:** found, not reviewed.
- **reviewed:** source, license, and requirements inspected.
- **tested:** executed in an isolated environment with recorded results.
- **deployed:** reachable through a managed worker and health-checked.
- **disabled:** intentionally unavailable.

Unknown values must remain unknown; do not fill them with guesses.
