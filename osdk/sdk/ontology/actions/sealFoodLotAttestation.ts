import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealFoodLotAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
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
    isPreservationVerified: {
      displayName: 'IsPreservationVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lotAttestationId: {
      displayName: 'LotAttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalEnergyKilojoules: {
      displayName: 'TotalEnergyKilojoules';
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
   * Seals a food lot attestation, verifying preservation protocols and recording the sealedAt timestamp.
   */
  export interface Params {
    readonly attestationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPreservationVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly lotAttestationId: ActionParam.PrimitiveType<'string'>;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly sealedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalEnergyKilojoules: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals a food lot attestation, verifying preservation protocols and recording the sealedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealFoodLotAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealFoodLotAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals a food lot attestation, verifying preservation protocols and recording the sealedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [attestationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPreservationVerified
 * @param {ActionParam.PrimitiveType<"string">} lotAttestationId
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [sealedAt]
 * @param {ActionParam.PrimitiveType<"double">} totalEnergyKilojoules
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealFoodLotAttestation extends ActionDefinition<sealFoodLotAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealFoodLotAttestation';
    description: 'Seals a food lot attestation, verifying preservation protocols and recording the sealedAt timestamp.';
    displayName: 'Seal Food Lot Attestation';
    modifiedEntities: {
      FoodLotAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: sealFoodLotAttestation.ParamsDefinition;
    rid: 'ri.action.seal-food-lot-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-food-lot-attestation';

    signatures: sealFoodLotAttestation.Signatures;
  };
  apiName: 'sealFoodLotAttestation';
  type: 'action';
  unsanitizedApiName: 'seal-food-lot-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealFoodLotAttestation: sealFoodLotAttestation = {
  apiName: 'sealFoodLotAttestation',
  type: 'action',
  unsanitizedApiName: 'seal-food-lot-attestation',
  osdkMetadata: $osdkMetadata,
};
