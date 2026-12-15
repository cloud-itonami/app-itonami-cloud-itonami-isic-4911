import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateServiceDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewAt: {
      displayName: 'LastReviewAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signOffRequired: {
      displayName: 'SignOffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Apply a governance decision to a proposed service dispatch requiring sign-off.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly signOffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a governance decision to a proposed service dispatch requiring sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateServiceDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateServiceDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a governance decision to a proposed service dispatch requiring sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewAt
 * @param {ActionParam.PrimitiveType<"boolean">} signOffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateServiceDispatch extends ActionDefinition<gateServiceDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateServiceDispatch';
    description: 'Apply a governance decision to a proposed service dispatch requiring sign-off.';
    displayName: 'Gate Service Dispatch';
    modifiedEntities: {
      RailSafetyGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: gateServiceDispatch.ParamsDefinition;
    rid: 'ri.action.gate-service-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-service-dispatch';

    signatures: gateServiceDispatch.Signatures;
  };
  apiName: 'gateServiceDispatch';
  type: 'action';
  unsanitizedApiName: 'gate-service-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateServiceDispatch: gateServiceDispatch = {
  apiName: 'gateServiceDispatch',
  type: 'action',
  unsanitizedApiName: 'gate-service-dispatch',
  osdkMetadata: $osdkMetadata,
};
