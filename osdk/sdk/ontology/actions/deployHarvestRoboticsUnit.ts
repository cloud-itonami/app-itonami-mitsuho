import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployHarvestRoboticsUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isFieldReady: {
      displayName: 'IsFieldReady';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastMaintenance: {
      displayName: 'LastMaintenance';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    robotClass: {
      displayName: 'RobotClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotUnitId: {
      displayName: 'RobotUnitId';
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
   * Deploys a robotics unit (Giemon or Otete) to a cultivation cell, running field readiness checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFieldReady: ActionParam.PrimitiveType<'boolean'>;

    readonly lastMaintenance?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingHours: ActionParam.PrimitiveType<'integer'>;

    readonly robotClass: ActionParam.PrimitiveType<'string'>;

    readonly robotUnitId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys a robotics unit (Giemon or Otete) to a cultivation cell, running field readiness checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployHarvestRoboticsUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployHarvestRoboticsUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys a robotics unit (Giemon or Otete) to a cultivation cell, running field readiness checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFieldReady
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenance]
 * @param {ActionParam.PrimitiveType<"integer">} operatingHours
 * @param {ActionParam.PrimitiveType<"string">} robotClass
 * @param {ActionParam.PrimitiveType<"string">} robotUnitId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployHarvestRoboticsUnit extends ActionDefinition<deployHarvestRoboticsUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployHarvestRoboticsUnit';
    description: 'Deploys a robotics unit (Giemon or Otete) to a cultivation cell, running field readiness checks.';
    displayName: 'Deploy Harvest Robotics Unit';
    modifiedEntities: {
      HarvestRoboticsUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: deployHarvestRoboticsUnit.ParamsDefinition;
    rid: 'ri.action.deploy-harvest-robotics-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-harvest-robotics-unit';

    signatures: deployHarvestRoboticsUnit.Signatures;
  };
  apiName: 'deployHarvestRoboticsUnit';
  type: 'action';
  unsanitizedApiName: 'deploy-harvest-robotics-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployHarvestRoboticsUnit: deployHarvestRoboticsUnit = {
  apiName: 'deployHarvestRoboticsUnit',
  type: 'action',
  unsanitizedApiName: 'deploy-harvest-robotics-unit',
  osdkMetadata: $osdkMetadata,
};
