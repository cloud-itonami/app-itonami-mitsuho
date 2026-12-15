export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitsuho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitsuho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitsuhofoodagriculture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitsuho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitsuho Food & Agriculture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Mitsuho food-production actor covering crop cultivation, aquaculture, alternative protein, harvest robotics, and attestation-gated food lots within the Liberation Ladder L2 S" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mitsuho-food-agriculture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CultivationCell": "cellId",
  "CropPlanAttestation": "attestationId",
  "FoodLotAttestation": "lotAttestationId",
  "HarvestRoboticsUnit": "robotUnitId",
  "SilenAgricultureReview": "reviewId",
  "ParcelAttestation": "parcelAttestationId"
} as const;
export const ACTION_BINDINGS = {
  "activate-cultivation-cell": {
    "objectType": "CultivationCell",
    "primaryKey": "cellId"
  },
  "issue-crop-plan-attestation": {
    "objectType": "CropPlanAttestation",
    "primaryKey": "attestationId"
  },
  "seal-food-lot-attestation": {
    "objectType": "FoodLotAttestation",
    "primaryKey": "lotAttestationId"
  },
  "deploy-harvest-robotics-unit": {
    "objectType": "HarvestRoboticsUnit",
    "primaryKey": "robotUnitId"
  },
  "complete-silen-agriculture-review": {
    "objectType": "SilenAgricultureReview",
    "primaryKey": "reviewId"
  },
  "dispatch-parcel-attestation": {
    "objectType": "ParcelAttestation",
    "primaryKey": "parcelAttestationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
