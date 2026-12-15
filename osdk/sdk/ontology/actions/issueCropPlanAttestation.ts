import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCropPlanAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropVariety: {
      displayName: 'CropVariety';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGmoAttested: {
      displayName: 'IsGmoAttested';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plannedAreaHectares: {
      displayName: 'PlannedAreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates and issues a new crop plan attestation, validating that GMO content requires Council attestation and seed is non-patented.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropVariety: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGmoAttested: ActionParam.PrimitiveType<'boolean'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plannedAreaHectares: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and issues a new crop plan attestation, validating that GMO content requires Council attestation and seed is non-patented.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCropPlanAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCropPlanAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and issues a new crop plan attestation, validating that GMO content requires Council attestation and seed is non-patented.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropVariety
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isGmoAttested
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"double">} plannedAreaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCropPlanAttestation extends ActionDefinition<issueCropPlanAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCropPlanAttestation';
    description: 'Creates and issues a new crop plan attestation, validating that GMO content requires Council attestation and seed is non-patented.';
    displayName: 'Issue Crop Plan Attestation';
    modifiedEntities: {
      CropPlanAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCropPlanAttestation.ParamsDefinition;
    rid: 'ri.action.issue-crop-plan-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-crop-plan-attestation';

    signatures: issueCropPlanAttestation.Signatures;
  };
  apiName: 'issueCropPlanAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-crop-plan-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCropPlanAttestation: issueCropPlanAttestation = {
  apiName: 'issueCropPlanAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-crop-plan-attestation',
  osdkMetadata: $osdkMetadata,
};
