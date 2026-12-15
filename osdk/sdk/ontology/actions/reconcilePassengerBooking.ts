import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcilePassengerBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookedAt: {
      displayName: 'BookedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bookingId: {
      displayName: 'BookingId';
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
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passengerRef: {
      displayName: 'PassengerRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reconciled: {
      displayName: 'Reconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    serviceCode: {
      displayName: 'ServiceCode';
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
   * Mark a passenger booking as financially reconciled.
   */
  export interface Params {
    readonly bookedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passengerRef: ActionParam.PrimitiveType<'string'>;

    readonly reconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly serviceCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a passenger booking as financially reconciled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcilePassengerBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcilePassengerBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a passenger booking as financially reconciled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [bookedAt]
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fareAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} passengerRef
 * @param {ActionParam.PrimitiveType<"boolean">} [reconciled]
 * @param {ActionParam.PrimitiveType<"string">} serviceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcilePassengerBooking extends ActionDefinition<reconcilePassengerBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcilePassengerBooking';
    description: 'Mark a passenger booking as financially reconciled.';
    displayName: 'Reconcile Passenger Booking';
    modifiedEntities: {
      PassengerBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcilePassengerBooking.ParamsDefinition;
    rid: 'ri.action.reconcile-passenger-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-passenger-booking';

    signatures: reconcilePassengerBooking.Signatures;
  };
  apiName: 'reconcilePassengerBooking';
  type: 'action';
  unsanitizedApiName: 'reconcile-passenger-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcilePassengerBooking: reconcilePassengerBooking = {
  apiName: 'reconcilePassengerBooking',
  type: 'action',
  unsanitizedApiName: 'reconcile-passenger-booking',
  osdkMetadata: $osdkMetadata,
};
