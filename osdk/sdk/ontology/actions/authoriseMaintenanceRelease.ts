import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authoriseMaintenanceRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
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
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inspectionPassed: {
      displayName: 'InspectionPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maintenanceType: {
      displayName: 'MaintenanceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    releaseId: {
      displayName: 'ReleaseId';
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
   * Authorise a maintenance release after verifying inspection pass status.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly inspectionPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly maintenanceType: ActionParam.PrimitiveType<'string'>;

    readonly releasedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorise a maintenance release after verifying inspection pass status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authoriseMaintenanceRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authoriseMaintenanceRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorise a maintenance release after verifying inspection pass status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectionId]
 * @param {ActionParam.PrimitiveType<"boolean">} inspectionPassed
 * @param {ActionParam.PrimitiveType<"string">} maintenanceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [releasedAt]
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authoriseMaintenanceRelease extends ActionDefinition<authoriseMaintenanceRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authoriseMaintenanceRelease';
    description: 'Authorise a maintenance release after verifying inspection pass status.';
    displayName: 'Authorise Maintenance Release';
    modifiedEntities: {
      MaintenanceRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: authoriseMaintenanceRelease.ParamsDefinition;
    rid: 'ri.action.authorise-maintenance-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorise-maintenance-release';

    signatures: authoriseMaintenanceRelease.Signatures;
  };
  apiName: 'authoriseMaintenanceRelease';
  type: 'action';
  unsanitizedApiName: 'authorise-maintenance-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const authoriseMaintenanceRelease: authoriseMaintenanceRelease = {
  apiName: 'authoriseMaintenanceRelease',
  type: 'action',
  unsanitizedApiName: 'authorise-maintenance-release',
  osdkMetadata: $osdkMetadata,
};
