import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FoodLotAttestation } from './FoodLotAttestation.js';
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

export namespace ParcelAttestation {
  export type PropertyKeys =
    | 'createdAt'
    | 'destinationRegion'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isColdChainVerified'
    | 'lotAttestationId'
    | 'parcelAttestationId'
    | 'parcelCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly foodLotAttestation: $SingleLinkAccessor<FoodLotAttestation>;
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
     *   display name: 'DestinationRegion'
     */
    readonly destinationRegion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsColdChainVerified'
     */
    readonly isColdChainVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotAttestationId'
     */
    readonly lotAttestationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParcelAttestationId'
     */
    readonly parcelAttestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ParcelCode'
     */
    readonly parcelCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ParcelAttestation, ParcelAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParcelAttestation.Props = keyof ParcelAttestation.Props,
  > = $Osdk.Instance<ParcelAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParcelAttestation.Props = keyof ParcelAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ParcelAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ParcelAttestation';
  primaryKeyApiName: 'parcelAttestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ParcelAttestation.ObjectSet;
    props: ParcelAttestation.Props;
    linksType: ParcelAttestation.Links;
    strictProps: ParcelAttestation.StrictProps;
    requiredProps: 'parcelAttestationId';
    apiName: 'ParcelAttestation';
    description: 'An attestation record for a distribution parcel, linking food lots to delivery destinations under governance.';
    displayName: 'Parcel Attestation';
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
      foodLotAttestation: $ObjectMetadata.Link<FoodLotAttestation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'parcelAttestationId';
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
       *   display name: 'DestinationRegion'
       */
      destinationRegion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsColdChainVerified'
       */
      isColdChainVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotAttestationId'
       */
      lotAttestationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParcelAttestationId'
       */
      parcelAttestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParcelCode'
       */
      parcelCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ParcelAttestation';
    status: 'ACTIVE';
    titleProperty: 'parcelAttestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ParcelAttestation = {
  type: 'object',
  apiName: 'ParcelAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'parcelAttestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ParcelAttestation',
  },
} satisfies ParcelAttestation & { internalDoNotUseMetadata: { rid: string } } as ParcelAttestation;
