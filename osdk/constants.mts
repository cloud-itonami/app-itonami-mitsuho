export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitsuho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitsuho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitsuhoagricultureontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitsuho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitsuho Food & Agriculture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the mitsuho (瑞穂) food-and-agriculture actor covering cultivation cells, harvest robotics, attestation lexicons, and silen agriculture reviews within the Liberation Ladder L2 Sust" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mitsuhoAgricultureOntologyToRepositoryAnchor",
    "fromObject": "CultivationCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mitsuhoAgricultureOntologyToCanonicalParent",
    "fromObject": "CultivationCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/mitsuho-agriculture-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CultivationCell": "entityId",
  "HarvestRoboticsUnit": "entityId",
  "CropPlanAttestation": "entityId",
  "FoodLotAttestation": "entityId",
  "ParcelAttestation": "entityId",
  "SilenAgricultureReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-cultivation-cell": {
    "objectType": "CultivationCell",
    "primaryKey": "entityId"
  },
  "deploy-harvest-robotics-unit": {
    "objectType": "HarvestRoboticsUnit",
    "primaryKey": "entityId"
  },
  "issue-crop-plan-attestation": {
    "objectType": "CropPlanAttestation",
    "primaryKey": "entityId"
  },
  "seal-food-lot-attestation": {
    "objectType": "FoodLotAttestation",
    "primaryKey": "entityId"
  },
  "dispatch-parcel-attestation": {
    "objectType": "ParcelAttestation",
    "primaryKey": "entityId"
  },
  "complete-silen-agriculture-review": {
    "objectType": "SilenAgricultureReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
