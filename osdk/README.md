<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yard-ops — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yard-ops-v1`
- **Display Name**: Yard Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yardOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yardOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Trailer` (PK: `entityId`) — A freight trailer tracked through the yard from gate-in to gate-out.
- `DockDoor` (PK: `entityId`) — A physical loading dock door assigned to a trailer for cargo operations.
- `DockJob` (PK: `entityId`) — A work order linking a trailer to a dock door for loading or unloading operations.
- `LoadingRobot` (PK: `entityId`) — An autonomous loading robot operating within the yard to handle cargo movement.
- `RobotMission` (PK: `entityId`) — A dispatched mission assigning a loading robot to a specific yard task.
- `GateCheckpoint` (PK: `entityId`) — A gate entry or exit point that records trailer passage events.
