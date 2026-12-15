import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceOperation } from './ServiceOperation.js';
import type { MaintenanceRelease } from './MaintenanceRelease.js';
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

export namespace RailSafetyScope {
  export type PropertyKeys =
    | 'active'
    | 'certificationLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'operatorName'
    | 'releaseId'
    | 'scopeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredServices: ServiceOperation.ObjectSet;
    readonly scopingScope: $SingleLinkAccessor<MaintenanceRelease>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['string'] | undefined;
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
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorName'
     */
    readonly operatorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeId'
     */
    readonly scopeId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<RailSafetyScope, RailSafetyScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RailSafetyScope.Props = keyof RailSafetyScope.Props,
  > = $Osdk.Instance<RailSafetyScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RailSafetyScope.Props = keyof RailSafetyScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RailSafetyScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RailSafetyScope';
  primaryKeyApiName: 'scopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RailSafetyScope.ObjectSet;
    props: RailSafetyScope.Props;
    linksType: RailSafetyScope.Links;
    strictProps: RailSafetyScope.StrictProps;
    requiredProps: 'scopeId';
    apiName: 'RailSafetyScope';
    description: 'A certified safety-management-system scope held by the rail operator, defining which services and maintenance activities are authorised.';
    displayName: 'Safety Management Scope';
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
      coveredServices: $ObjectMetadata.Link<ServiceOperation, true>;
      scopingScope: $ObjectMetadata.Link<MaintenanceRelease, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scopeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorName'
       */
      operatorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeId'
       */
      scopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.RailSafetyScope';
    status: 'ACTIVE';
    titleProperty: 'scopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const RailSafetyScope = {
  type: 'object',
  apiName: 'RailSafetyScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RailSafetyScope',
  },
} satisfies RailSafetyScope & { internalDoNotUseMetadata: { rid: string } } as RailSafetyScope;
