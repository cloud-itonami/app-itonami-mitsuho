import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSilenAgricultureReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isOceanFishingProhibited: {
      displayName: 'IsOceanFishingProhibited';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewScope: {
      displayName: 'ReviewScope';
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
   * Finalizes a silen agriculture review, computing the compliance score and confirming ocean fishing exclusion.
   */
  export interface Params {
    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOceanFishingProhibited: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewId: ActionParam.PrimitiveType<'string'>;

    readonly reviewScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a silen agriculture review, computing the compliance score and confirming ocean fishing exclusion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSilenAgricultureReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSilenAgricultureReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a silen agriculture review, computing the compliance score and confirming ocean fishing exclusion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOceanFishingProhibited
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} reviewId
 * @param {ActionParam.PrimitiveType<"string">} reviewScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSilenAgricultureReview extends ActionDefinition<completeSilenAgricultureReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSilenAgricultureReview';
    description: 'Finalizes a silen agriculture review, computing the compliance score and confirming ocean fishing exclusion.';
    displayName: 'Complete Silen Agriculture Review';
    modifiedEntities: {
      SilenAgricultureReview: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSilenAgricultureReview.ParamsDefinition;
    rid: 'ri.action.complete-silen-agriculture-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-silen-agriculture-review';

    signatures: completeSilenAgricultureReview.Signatures;
  };
  apiName: 'completeSilenAgricultureReview';
  type: 'action';
  unsanitizedApiName: 'complete-silen-agriculture-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSilenAgricultureReview: completeSilenAgricultureReview = {
  apiName: 'completeSilenAgricultureReview',
  type: 'action',
  unsanitizedApiName: 'complete-silen-agriculture-review',
  osdkMetadata: $osdkMetadata,
};
