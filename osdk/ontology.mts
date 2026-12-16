import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCultivationCell = defineObject({
  apiName: "CultivationCell",
  displayName: "Cultivation Cell",
  pluralDisplayName: "Cultivation Cells",
  description: "A governed production cell (field, aquaculture tank, fermentation chamber, or robotics bay) within the mitsuho food-and-agriculture actor, classified by ISIC Rev.5 0161.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellType: str(),
    capacityKilojoulesPerDay: dbl(),
    active: bool(),
    activatedAt: ts(),
    gmoAttestationRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRoboticsUnit = defineObject({
  apiName: "HarvestRoboticsUnit",
  displayName: "Harvest Robotics Unit",
  pluralDisplayName: "Harvest Robotics Units",
  description: "An autonomous or semi-autonomous robotics unit (Giemon-class crawler or higher) deployed for harvest operations within a cultivation cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roboticsClass: str(),
    deployedAt: ts(),
    operational: bool(),
    harvestThroughputPerHour: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropPlanAttestation = defineObject({
  apiName: "CropPlanAttestation",
  displayName: "Crop Plan Attestation",
  pluralDisplayName: "Crop Plan Attestations",
  description: "A governed attestation lexicon record binding a crop plan to a cultivation cell, carrying Council and witness gates for production authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planDigest: str(),
    issuedAt: ts(),
    councilGated: bool(),
    witnessGated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodLotAttestation = defineObject({
  apiName: "FoodLotAttestation",
  displayName: "Food Lot Attestation",
  pluralDisplayName: "Food Lot Attestations",
  description: "A governed attestation lexicon record sealing a food production lot, binding quality, provenance, and safety gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotDigest: str(),
    sealedAt: ts(),
    energyContentKilojoules: dbl(),
    preservationMethod: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParcelAttestation = defineObject({
  apiName: "ParcelAttestation",
  displayName: "Parcel Attestation",
  pluralDisplayName: "Parcel Attestations",
  description: "A governed attestation lexicon record dispatching a food parcel to a designated recipient, carrying egress and chain-of-custody gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelDigest: str(),
    dispatchedAt: ts(),
    recipientDid: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenAgricultureReview = defineObject({
  apiName: "SilenAgricultureReview",
  displayName: "Silen Agriculture Review",
  pluralDisplayName: "Silen Agriculture Reviews",
  description: "A governed review record for silen (silent/autonomous) agriculture operations, carrying charter gates and maturity assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewDigest: str(),
    completedAt: ts(),
    maturityLevel: int(),
    charterGatePassed: bool(),
    resourceGatePassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellContainsRoboticsUnit = defineLink({
  apiName: "cellContainsRoboticsUnit",
  one: {
    object: objCultivationCell,
    metadata: {
      apiName: "deployedUnits",
      displayName: "deployedUnits",
      pluralDisplayName: "deployedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRoboticsUnit,
    metadata: {
      apiName: "hostCell",
      displayName: "hostCell",
      pluralDisplayName: "hostCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellHasCropPlanAttestation = defineLink({
  apiName: "cellHasCropPlanAttestation",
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
      apiName: "governingCell",
      displayName: "governingCell",
      pluralDisplayName: "governingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropPlanAttestationYieldsFoodLot = defineLink({
  apiName: "cropPlanAttestationYieldsFoodLot",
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
      apiName: "sourceAttestation",
      displayName: "sourceAttestation",
      pluralDisplayName: "sourceAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "sourceFoodLot",
      displayName: "sourceFoodLot",
      pluralDisplayName: "sourceFoodLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellReviewedBySilenReview = defineLink({
  apiName: "cellReviewedBySilenReview",
  one: {
    object: objCultivationCell,
    metadata: {
      apiName: "silenAgricultureReviews",
      displayName: "silenAgricultureReviews",
      pluralDisplayName: "silenAgricultureReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenAgricultureReview,
    metadata: {
      apiName: "reviewedCell",
      displayName: "reviewedCell",
      pluralDisplayName: "reviewedCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mitsuhoAgricultureOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mitsuhoAgricultureOntologyGovernedRecords",
      displayName: "mitsuhoAgricultureOntologyGovernedRecords",
      pluralDisplayName: "mitsuhoAgricultureOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mitsuhoAgricultureOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mitsuhoAgricultureOntologyDomainItems",
      displayName: "mitsuhoAgricultureOntologyDomainItems",
      pluralDisplayName: "mitsuhoAgricultureOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateCultivationCell = defineCreateObjectAction({
  objectType: objCultivationCell,
  apiName: "activate-cultivation-cell",
  displayName: "Activate Cultivation Cell",
  description: "Activates a cultivation cell under charter gates, setting the active flag and recording the activation timestamp. Requires Council gate for GMO-enabled cells.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellType: reqStr(),
    capacityKilojoulesPerDay: reqDbl(),
    active: reqBool(),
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
  description: "Deploys a robotics unit into a cultivation cell, recording deployment timestamp and setting operational status. Validates robotics class inheritance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roboticsClass: reqStr(),
    deployedAt: reqTs(),
    operational: reqBool(),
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
  description: "Issues a crop plan attestation bound to a cultivation cell, computing the plan digest and applying Council and witness gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planDigest: reqStr(),
    issuedAt: reqTs(),
    councilGated: reqBool(),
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
  description: "Seals a food production lot attestation, computing the lot digest, recording energy content, and applying preservation method gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotDigest: reqStr(),
    sealedAt: reqTs(),
    energyContentKilojoules: reqDbl(),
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
  description: "Dispatches a food parcel attestation, validating egress posture under Green-Cross ADR-2608130100 and binding recipient DID for chain-of-custody.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelDigest: reqStr(),
    dispatchedAt: reqTs(),
    recipientDid: reqStr(),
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
  description: "Completes a silen agriculture review, recording maturity level, charter gate and resource gate assessments, and the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewDigest: reqStr(),
    completedAt: reqTs(),
    maturityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
