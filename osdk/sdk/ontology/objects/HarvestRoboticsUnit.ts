import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CultivationCell } from './CultivationCell.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HarvestRoboticsUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFieldReady'
    | 'lastMaintenance'
    | 'operatingHours'
    | 'robotClass'
    | 'robotUnitId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cultivationCells: CultivationCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFieldReady'
     */
    readonly isFieldReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenance'
     */
    readonly lastMaintenance: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingHours'
     */
    readonly operatingHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotClass'
     */
    readonly robotClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotUnitId'
     */
    readonly robotUnitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HarvestRoboticsUnit, HarvestRoboticsUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestRoboticsUnit.Props = keyof HarvestRoboticsUnit.Props,
  > = $Osdk.Instance<HarvestRoboticsUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestRoboticsUnit.Props = keyof HarvestRoboticsUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HarvestRoboticsUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HarvestRoboticsUnit';
  primaryKeyApiName: 'robotUnitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HarvestRoboticsUnit.ObjectSet;
    props: HarvestRoboticsUnit.Props;
    linksType: HarvestRoboticsUnit.Links;
    strictProps: HarvestRoboticsUnit.StrictProps;
    requiredProps: 'robotUnitId';
    apiName: 'HarvestRoboticsUnit';
    description: 'A robotics unit (Giemon crawler or Otete arm) deployed for harvest operations, inheriting capabilities from the kuni-umi platform.';
    displayName: 'Harvest Robotics Unit';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cultivationCells: $ObjectMetadata.Link<CultivationCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'robotUnitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFieldReady'
       */
      isFieldReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenance'
       */
      lastMaintenance: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingHours'
       */
      operatingHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotClass'
       */
      robotClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotUnitId'
       */
      robotUnitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HarvestRoboticsUnit';
    status: 'ACTIVE';
    titleProperty: 'robotUnitId';
    type: 'object';
    visibility: undefined;
  };
}

export const HarvestRoboticsUnit = {
  type: 'object',
  apiName: 'HarvestRoboticsUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'robotUnitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HarvestRoboticsUnit',
  },
} satisfies HarvestRoboticsUnit & { internalDoNotUseMetadata: { rid: string } } as HarvestRoboticsUnit;
