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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    charterGatePassed: {
      displayName: 'CharterGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceGatePassed: {
      displayName: 'ResourceGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewDigest: {
      displayName: 'ReviewDigest';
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
   * Completes a silen agriculture review, recording maturity level, charter gate and resource gate assessments, and the completion timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly charterGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maturityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes a silen agriculture review, recording maturity level, charter gate and resource gate assessments, and the completion timestamp.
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
 * Completes a silen agriculture review, recording maturity level, charter gate and resource gate assessments, and the completion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [charterGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maturityLevel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [resourceGatePassed]
 * @param {ActionParam.PrimitiveType<"string">} reviewDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSilenAgricultureReview extends ActionDefinition<completeSilenAgricultureReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSilenAgricultureReview';
    description: 'Completes a silen agriculture review, recording maturity level, charter gate and resource gate assessments, and the completion timestamp.';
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
