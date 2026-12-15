import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropPlanAttestation } from './CropPlanAttestation.js';
import type { ParcelAttestation } from './ParcelAttestation.js';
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

export namespace FoodLotAttestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPreservationVerified'
    | 'lotAttestationId'
    | 'lotCode'
    | 'sealedAt'
    | 'totalEnergyKilojoules'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cropPlanAttestation: $SingleLinkAccessor<CropPlanAttestation>;
    readonly parcelAttestations: ParcelAttestation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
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
     *   display name: 'IsPreservationVerified'
     */
    readonly isPreservationVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotAttestationId'
     */
    readonly lotAttestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LotCode'
     */
    readonly lotCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealedAt'
     */
    readonly sealedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalEnergyKilojoules'
     */
    readonly totalEnergyKilojoules: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FoodLotAttestation, FoodLotAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodLotAttestation.Props = keyof FoodLotAttestation.Props,
  > = $Osdk.Instance<FoodLotAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodLotAttestation.Props = keyof FoodLotAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FoodLotAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FoodLotAttestation';
  primaryKeyApiName: 'lotAttestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FoodLotAttestation.ObjectSet;
    props: FoodLotAttestation.Props;
    linksType: FoodLotAttestation.Links;
    strictProps: FoodLotAttestation.StrictProps;
    requiredProps: 'lotAttestationId';
    apiName: 'FoodLotAttestation';
    description: 'A signed attestation for a food production lot, ensuring traceability from seed to plate under the L2 Sustenance Tier governance.';
    displayName: 'Food Lot Attestation';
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
      cropPlanAttestation: $ObjectMetadata.Link<CropPlanAttestation, false>;
      parcelAttestations: $ObjectMetadata.Link<ParcelAttestation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lotAttestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPreservationVerified'
       */
      isPreservationVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotAttestationId'
       */
      lotAttestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotCode'
       */
      lotCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealedAt'
       */
      sealedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalEnergyKilojoules'
       */
      totalEnergyKilojoules: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FoodLotAttestation';
    status: 'ACTIVE';
    titleProperty: 'lotAttestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const FoodLotAttestation = {
  type: 'object',
  apiName: 'FoodLotAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lotAttestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FoodLotAttestation',
  },
} satisfies FoodLotAttestation & { internalDoNotUseMetadata: { rid: string } } as FoodLotAttestation;
