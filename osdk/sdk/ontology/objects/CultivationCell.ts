import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropPlanAttestation } from './CropPlanAttestation.js';
import type { HarvestRoboticsUnit } from './HarvestRoboticsUnit.js';
import type { SilenAgricultureReview } from './SilenAgricultureReview.js';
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

export namespace CultivationCell {
  export type PropertyKeys =
    | 'capacityKilojoulesPerDay'
    | 'cellId'
    | 'cellType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCharterGated'
    | 'lastCharterReview'
    | 'reviewId'
    | 'robotUnitId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cropPlanAttestations: CropPlanAttestation.ObjectSet;
    readonly harvestRoboticsUnit: $SingleLinkAccessor<HarvestRoboticsUnit>;
    readonly silenAgricultureReview: $SingleLinkAccessor<SilenAgricultureReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityKilojoulesPerDay'
     */
    readonly capacityKilojoulesPerDay: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CellType'
     */
    readonly cellType: $PropType['string'] | undefined;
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
     *   display name: 'IsCharterGated'
     */
    readonly isCharterGated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCharterReview'
     */
    readonly lastCharterReview: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotUnitId'
     */
    readonly robotUnitId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CultivationCell, CultivationCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultivationCell.Props = keyof CultivationCell.Props,
  > = $Osdk.Instance<CultivationCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultivationCell.Props = keyof CultivationCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CultivationCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CultivationCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CultivationCell.ObjectSet;
    props: CultivationCell.Props;
    linksType: CultivationCell.Links;
    strictProps: CultivationCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'CultivationCell';
    description: 'A production cell (field, aquaculture pond, fermentation vessel, or robotics bay) within the Mitsuho actor, governed by charter gates and ISIC Rev.5 0161 classification.';
    displayName: 'Cultivation Cell';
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
      cropPlanAttestations: $ObjectMetadata.Link<CropPlanAttestation, true>;
      harvestRoboticsUnit: $ObjectMetadata.Link<HarvestRoboticsUnit, false>;
      silenAgricultureReview: $ObjectMetadata.Link<SilenAgricultureReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityKilojoulesPerDay'
       */
      capacityKilojoulesPerDay: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellType'
       */
      cellType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCharterGated'
       */
      isCharterGated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCharterReview'
       */
      lastCharterReview: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotUnitId'
       */
      robotUnitId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CultivationCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const CultivationCell = {
  type: 'object',
  apiName: 'CultivationCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CultivationCell',
  },
} satisfies CultivationCell & { internalDoNotUseMetadata: { rid: string } } as CultivationCell;
