import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchParcelAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    isColdChainVerified: {
      displayName: 'IsColdChainVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lotAttestationId: {
      displayName: 'LotAttestationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parcelAttestationId: {
      displayName: 'ParcelAttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parcelCode: {
      displayName: 'ParcelCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Dispatches a parcel linked to a food lot, verifying cold chain integrity and recording dispatch time.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationRegion: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isColdChainVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly lotAttestationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly parcelAttestationId: ActionParam.PrimitiveType<'string'>;

    readonly parcelCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a parcel linked to a food lot, verifying cold chain integrity and recording dispatch time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchParcelAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchParcelAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a parcel linked to a food lot, verifying cold chain integrity and recording dispatch time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isColdChainVerified
 * @param {ActionParam.PrimitiveType<"string">} [lotAttestationId]
 * @param {ActionParam.PrimitiveType<"string">} parcelAttestationId
 * @param {ActionParam.PrimitiveType<"string">} parcelCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchParcelAttestation extends ActionDefinition<dispatchParcelAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchParcelAttestation';
    description: 'Dispatches a parcel linked to a food lot, verifying cold chain integrity and recording dispatch time.';
    displayName: 'Dispatch Parcel Attestation';
    modifiedEntities: {
      ParcelAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchParcelAttestation.ParamsDefinition;
    rid: 'ri.action.dispatch-parcel-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-parcel-attestation';

    signatures: dispatchParcelAttestation.Signatures;
  };
  apiName: 'dispatchParcelAttestation';
  type: 'action';
  unsanitizedApiName: 'dispatch-parcel-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchParcelAttestation: dispatchParcelAttestation = {
  apiName: 'dispatchParcelAttestation',
  type: 'action',
  unsanitizedApiName: 'dispatch-parcel-attestation',
  osdkMetadata: $osdkMetadata,
};
