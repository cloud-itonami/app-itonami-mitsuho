import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCultivationCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityKilojoulesPerDay: {
      displayName: 'CapacityKilojoulesPerDay';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellType: {
      displayName: 'CellType';
      multiplicity: false;
      nullable: false;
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
    isCharterGated: {
      displayName: 'IsCharterGated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCharterReview: {
      displayName: 'LastCharterReview';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotUnitId: {
      displayName: 'RobotUnitId';
      multiplicity: false;
      nullable: true;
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
   * Activates a cultivation cell after charter gate approval, setting isCharterGated to false and recording the review timestamp.
   */
  export interface Params {
    readonly capacityKilojoulesPerDay: ActionParam.PrimitiveType<'double'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCharterGated: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCharterReview?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotUnitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a cultivation cell after charter gate approval, setting isCharterGated to false and recording the review timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCultivationCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCultivationCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a cultivation cell after charter gate approval, setting isCharterGated to false and recording the review timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityKilojoulesPerDay
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCharterGated
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCharterReview]
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"string">} [robotUnitId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCultivationCell extends ActionDefinition<activateCultivationCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCultivationCell';
    description: 'Activates a cultivation cell after charter gate approval, setting isCharterGated to false and recording the review timestamp.';
    displayName: 'Activate Cultivation Cell';
    modifiedEntities: {
      CultivationCell: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCultivationCell.ParamsDefinition;
    rid: 'ri.action.activate-cultivation-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-cultivation-cell';

    signatures: activateCultivationCell.Signatures;
  };
  apiName: 'activateCultivationCell';
  type: 'action';
  unsanitizedApiName: 'activate-cultivation-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCultivationCell: activateCultivationCell = {
  apiName: 'activateCultivationCell',
  type: 'action',
  unsanitizedApiName: 'activate-cultivation-cell',
  osdkMetadata: $osdkMetadata,
};
