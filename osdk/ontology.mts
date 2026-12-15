import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mitsuho under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCultivationCell = defineObject({
  apiName: "CultivationCell",
  displayName: "Cultivation Cell",
  pluralDisplayName: "Cultivation Cells",
  description: "A production cell (field, aquaculture pond, fermentation vessel, or robotics bay) within the Mitsuho actor, governed by charter gates and ISIC Rev.5 0161 classification.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellType: str(),
    capacityKilojoulesPerDay: dbl(),
    isCharterGated: bool(),
    lastCharterReview: ts(),
    robotUnitId: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropPlanAttestation = defineObject({
  apiName: "CropPlanAttestation",
  displayName: "Crop Plan Attestation",
  pluralDisplayName: "Crop Plan Attestations",
  description: "A signed attestation record governing a crop plan, produced via the lex/cropPlanAttestation lexicon and wire/lexicons/cropPlanAttestation.json schema.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    cropVariety: str(),
    plannedAreaHectares: dbl(),
    isGmoAttested: bool(),
    issuedAt: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodLotAttestation = defineObject({
  apiName: "FoodLotAttestation",
  displayName: "Food Lot Attestation",
  pluralDisplayName: "Food Lot Attestations",
  description: "A signed attestation for a food production lot, ensuring traceability from seed to plate under the L2 Sustenance Tier governance.",
  primaryKeyPropertyApiName: "lotAttestationId",
  titlePropertyApiName: "lotAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotAttestationId: str(),
    lotCode: str(),
    totalEnergyKilojoules: dbl(),
    isPreservationVerified: bool(),
    sealedAt: ts(),
    attestationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRoboticsUnit = defineObject({
  apiName: "HarvestRoboticsUnit",
  displayName: "Harvest Robotics Unit",
  pluralDisplayName: "Harvest Robotics Units",
  description: "A robotics unit (Giemon crawler or Otete arm) deployed for harvest operations, inheriting capabilities from the kuni-umi platform.",
  primaryKeyPropertyApiName: "robotUnitId",
  titlePropertyApiName: "robotUnitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotUnitId: str(),
    robotClass: str(),
    operatingHours: int(),
    isFieldReady: bool(),
    lastMaintenance: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenAgricultureReview = defineObject({
  apiName: "SilenAgricultureReview",
  displayName: "Silen Agriculture Review",
  pluralDisplayName: "Silen Agriculture Reviews",
  description: "A governance review record for silen (submerged/aquaculture) agriculture operations, produced via the lex/silenAgricultureReview lexicon.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewScope: str(),
    complianceScore: dbl(),
    isOceanFishingProhibited: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParcelAttestation = defineObject({
  apiName: "ParcelAttestation",
  displayName: "Parcel Attestation",
  pluralDisplayName: "Parcel Attestations",
  description: "An attestation record for a distribution parcel, linking food lots to delivery destinations under governance.",
  primaryKeyPropertyApiName: "parcelAttestationId",
  titlePropertyApiName: "parcelAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    parcelAttestationId: str(),
    parcelCode: str(),
    destinationRegion: str(),
    isColdChainVerified: bool(),
    dispatchedAt: ts(),
    lotAttestationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellContainsCropPlan = defineLink({
  apiName: "cellContainsCropPlan",
  one: {
    object: objCultivationCell,
    metadata: {
      apiName: "cropPlanAttestations",
      displayName: "cropPlanAttestations",
      pluralDisplayName: "cropPlanAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropPlanAttestation,
    metadata: {
      apiName: "cultivationCell",
      displayName: "cultivationCell",
      pluralDisplayName: "cultivationCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkCropPlanYieldsFoodLot = defineLink({
  apiName: "cropPlanYieldsFoodLot",
  one: {
    object: objCropPlanAttestation,
    metadata: {
      apiName: "foodLotAttestations",
      displayName: "foodLotAttestations",
      pluralDisplayName: "foodLotAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodLotAttestation,
    metadata: {
      apiName: "cropPlanAttestation",
      displayName: "cropPlanAttestation",
      pluralDisplayName: "cropPlanAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkHarvestUnitOperatesInCell = defineLink({
  apiName: "harvestUnitOperatesInCell",
  one: {
    object: objHarvestRoboticsUnit,
    metadata: {
      apiName: "cultivationCells",
      displayName: "cultivationCells",
      pluralDisplayName: "cultivationCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationCell,
    metadata: {
      apiName: "harvestRoboticsUnit",
      displayName: "harvestRoboticsUnit",
      pluralDisplayName: "harvestRoboticsUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotUnitId",
});

export const linkSilenReviewCoversCell = defineLink({
  apiName: "silenReviewCoversCell",
  one: {
    object: objSilenAgricultureReview,
    metadata: {
      apiName: "cultivationCells",
      displayName: "cultivationCells",
      pluralDisplayName: "cultivationCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationCell,
    metadata: {
      apiName: "silenAgricultureReview",
      displayName: "silenAgricultureReview",
      pluralDisplayName: "silenAgricultureReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const linkFoodLotDispatchedAsParcel = defineLink({
  apiName: "foodLotDispatchedAsParcel",
  one: {
    object: objFoodLotAttestation,
    metadata: {
      apiName: "parcelAttestations",
      displayName: "parcelAttestations",
      pluralDisplayName: "parcelAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParcelAttestation,
    metadata: {
      apiName: "foodLotAttestation",
      displayName: "foodLotAttestation",
      pluralDisplayName: "foodLotAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotAttestationId",
});

export const actionActivateCultivationCell = defineCreateObjectAction({
  objectType: objCultivationCell,
  apiName: "activate-cultivation-cell",
  displayName: "Activate Cultivation Cell",
  description: "Activates a cultivation cell after charter gate approval, setting isCharterGated to false and recording the review timestamp.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellType: reqStr(),
    capacityKilojoulesPerDay: reqDbl(),
    isCharterGated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCropPlanAttestation = defineCreateObjectAction({
  objectType: objCropPlanAttestation,
  apiName: "issue-crop-plan-attestation",
  displayName: "Issue Crop Plan Attestation",
  description: "Creates and issues a new crop plan attestation, validating that GMO content requires Council attestation and seed is non-patented.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    cropVariety: reqStr(),
    plannedAreaHectares: reqDbl(),
    isGmoAttested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealFoodLotAttestation = defineCreateObjectAction({
  objectType: objFoodLotAttestation,
  apiName: "seal-food-lot-attestation",
  displayName: "Seal Food Lot Attestation",
  description: "Seals a food lot attestation, verifying preservation protocols and recording the sealedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    lotAttestationId: reqStr(),
    lotCode: reqStr(),
    totalEnergyKilojoules: reqDbl(),
    isPreservationVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployHarvestRoboticsUnit = defineCreateObjectAction({
  objectType: objHarvestRoboticsUnit,
  apiName: "deploy-harvest-robotics-unit",
  displayName: "Deploy Harvest Robotics Unit",
  description: "Deploys a robotics unit (Giemon or Otete) to a cultivation cell, running field readiness checks.",
  status: "active",
  parameterConfiguration: {
    robotUnitId: reqStr(),
    robotClass: reqStr(),
    operatingHours: reqInt(),
    isFieldReady: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSilenAgricultureReview = defineCreateObjectAction({
  objectType: objSilenAgricultureReview,
  apiName: "complete-silen-agriculture-review",
  displayName: "Complete Silen Agriculture Review",
  description: "Finalizes a silen agriculture review, computing the compliance score and confirming ocean fishing exclusion.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewScope: reqStr(),
    complianceScore: reqDbl(),
    isOceanFishingProhibited: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchParcelAttestation = defineCreateObjectAction({
  objectType: objParcelAttestation,
  apiName: "dispatch-parcel-attestation",
  displayName: "Dispatch Parcel Attestation",
  description: "Dispatches a parcel linked to a food lot, verifying cold chain integrity and recording dispatch time.",
  status: "active",
  parameterConfiguration: {
    parcelAttestationId: reqStr(),
    parcelCode: reqStr(),
    destinationRegion: reqStr(),
    isColdChainVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
