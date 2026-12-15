import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TrackInspectionRecord } from './TrackInspectionRecord.js';
import type { RailSafetyScope } from './RailSafetyScope.js';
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

export namespace MaintenanceRelease {
  export type PropertyKeys =
    | 'assetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectionId'
    | 'inspectionPassed'
    | 'maintenanceType'
    | 'releasedAt'
    | 'releaseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enablingInspection: $SingleLinkAccessor<TrackInspectionRecord>;
    readonly scopedReleases: RailSafetyScope.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'] | undefined;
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
     *   display name: 'InspectionId'
     */
    readonly inspectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionPassed'
     */
    readonly inspectionPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceType'
     */
    readonly maintenanceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleasedAt'
     */
    readonly releasedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<MaintenanceRelease, MaintenanceRelease.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceRelease.Props = keyof MaintenanceRelease.Props,
  > = $Osdk.Instance<MaintenanceRelease, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceRelease.Props = keyof MaintenanceRelease.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaintenanceRelease extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaintenanceRelease';
  primaryKeyApiName: 'releaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaintenanceRelease.ObjectSet;
    props: MaintenanceRelease.Props;
    linksType: MaintenanceRelease.Links;
    strictProps: MaintenanceRelease.StrictProps;
    requiredProps: 'releaseId';
    apiName: 'MaintenanceRelease';
    description: 'A release record authorising maintenance activity on rolling stock or track, gated by inspection results.';
    displayName: 'Maintenance Release';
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
      enablingInspection: $ObjectMetadata.Link<TrackInspectionRecord, false>;
      scopedReleases: $ObjectMetadata.Link<RailSafetyScope, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'releaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InspectionId'
       */
      inspectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionPassed'
       */
      inspectionPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceType'
       */
      maintenanceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleasedAt'
       */
      releasedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.MaintenanceRelease';
    status: 'ACTIVE';
    titleProperty: 'releaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaintenanceRelease = {
  type: 'object',
  apiName: 'MaintenanceRelease',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'releaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaintenanceRelease',
  },
} satisfies MaintenanceRelease & { internalDoNotUseMetadata: { rid: string } } as MaintenanceRelease;
