import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceOperation } from './ServiceOperation.js';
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

export namespace PassengerBooking {
  export type PropertyKeys =
    | 'bookedAt'
    | 'bookingId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fareAmount'
    | 'governanceStatus'
    | 'passengerRef'
    | 'reconciled'
    | 'serviceCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bookings: ServiceOperation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookedAt'
     */
    readonly bookedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'];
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
     *   display name: 'FareAmount'
     */
    readonly fareAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassengerRef'
     */
    readonly passengerRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Reconciled'
     */
    readonly reconciled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCode'
     */
    readonly serviceCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PassengerBooking, PassengerBooking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PassengerBooking.Props = keyof PassengerBooking.Props,
  > = $Osdk.Instance<PassengerBooking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PassengerBooking.Props = keyof PassengerBooking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PassengerBooking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PassengerBooking';
  primaryKeyApiName: 'bookingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PassengerBooking.ObjectSet;
    props: PassengerBooking.Props;
    linksType: PassengerBooking.Links;
    strictProps: PassengerBooking.StrictProps;
    requiredProps: 'bookingId';
    apiName: 'PassengerBooking';
    description: 'A booking record for a passenger journey on the interurban passenger rail network.';
    displayName: 'Passenger Booking';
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
      bookings: $ObjectMetadata.Link<ServiceOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookedAt'
       */
      bookedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FareAmount'
       */
      fareAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassengerRef'
       */
      passengerRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Reconciled'
       */
      reconciled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCode'
       */
      serviceCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PassengerBooking';
    status: 'ACTIVE';
    titleProperty: 'bookingId';
    type: 'object';
    visibility: undefined;
  };
}

export const PassengerBooking = {
  type: 'object',
  apiName: 'PassengerBooking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PassengerBooking',
  },
} satisfies PassengerBooking & { internalDoNotUseMetadata: { rid: string } } as PassengerBooking;
