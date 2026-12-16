<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-magatama — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-magatama-v1`
- **Display Name**: Shionome Flow & Suimin Evidence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shionomeSuiminPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shionomeSuiminPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShionomeRegimeSnapshot` (PK: `entityId`) — An aggregate observation of population-level flow regimes captured by the shionome_regime_observer cell.
- `ShionomeFlowGraph` (PK: `entityId`) — A directed graph of flow nodes and edges representing population movement patterns across the Shionome pipeline.
- `SuiminEvidenceGrade` (PK: `entityId`) — A population-level evidence grade assigned by the suimin_evidence_grade cell to a source of evidence.
- `SuiminReferralRoute` (PK: `entityId`) — A routing decision directing a person toward local care resources, produced by the suimin_referral_router cell.
- `SuiminTreatmentSynthesis` (PK: `entityId`) — A population-level treatment summary synthesized by the suimin_treatment_synthesize cell from graded evidence.
- `ShionomeSocialPost` (PK: `entityId`) — A governed social media post produced by the shionome_social_post cell, subject to disclaimer and signature gates.
