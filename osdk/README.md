<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mitsuho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mitsuho-v1`
- **Display Name**: Mitsuho Food & Agriculture Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mitsuhoAgricultureOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mitsuhoAgricultureOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CultivationCell` (PK: `entityId`) — A governed production cell (field, aquaculture tank, fermentation chamber, or robotics bay) within the mitsuho food-and-agriculture actor, classified by ISIC Rev.5 0161.
- `HarvestRoboticsUnit` (PK: `entityId`) — An autonomous or semi-autonomous robotics unit (Giemon-class crawler or higher) deployed for harvest operations within a cultivation cell.
- `CropPlanAttestation` (PK: `entityId`) — A governed attestation lexicon record binding a crop plan to a cultivation cell, carrying Council and witness gates for production authorization.
- `FoodLotAttestation` (PK: `entityId`) — A governed attestation lexicon record sealing a food production lot, binding quality, provenance, and safety gates.
- `ParcelAttestation` (PK: `entityId`) — A governed attestation lexicon record dispatching a food parcel to a designated recipient, carrying egress and chain-of-custody gates.
- `SilenAgricultureReview` (PK: `entityId`) — A governed review record for silen (silent/autonomous) agriculture operations, carrying charter gates and maturity assessments.
