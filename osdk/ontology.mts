import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4911 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRailSafetyScope = defineObject({
  apiName: "RailSafetyScope",
  displayName: "Safety Management Scope",
  pluralDisplayName: "Safety Management Scopes",
  description: "A certified safety-management-system scope held by the rail operator, defining which services and maintenance activities are authorised.",
  primaryKeyPropertyApiName: "scopeId",
  titlePropertyApiName: "scopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scopeId: str(),
    operatorName: str(),
    certificationLevel: str(),
    issuedAt: ts(),
    active: bool(),
    releaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackInspectionRecord = defineObject({
  apiName: "TrackInspectionRecord",
  displayName: "Track Inspection Record",
  pluralDisplayName: "Track Inspection Records",
  description: "A robotics-generated inspection record for track segments, capturing condition findings and maintenance recommendations.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    trackSegmentId: str(),
    robotId: str(),
    defectCount: int(),
    severityScore: dbl(),
    inspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPassengerBooking = defineObject({
  apiName: "PassengerBooking",
  displayName: "Passenger Booking",
  pluralDisplayName: "Passenger Bookings",
  description: "A booking record for a passenger journey on the interurban passenger rail network.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    passengerRef: str(),
    serviceCode: str(),
    fareAmount: dbl(),
    bookedAt: ts(),
    reconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRailSafetyGovernor = defineObject({
  apiName: "RailSafetyGovernor",
  displayName: "Rail Safety Governor",
  pluralDisplayName: "Rail Safety Governors",
  description: "An independent governance actor that gates high-risk or safety-critical actions requiring human sign-off.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governanceLevel: str(),
    signOffRequired: bool(),
    lastReviewAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRelease = defineObject({
  apiName: "MaintenanceRelease",
  displayName: "Maintenance Release",
  pluralDisplayName: "Maintenance Releases",
  description: "A release record authorising maintenance activity on rolling stock or track, gated by inspection results.",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "releaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    releaseId: str(),
    assetId: str(),
    maintenanceType: str(),
    inspectionPassed: bool(),
    releasedAt: ts(),
    inspectionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceOperation = defineObject({
  apiName: "ServiceOperation",
  displayName: "Service Operation",
  pluralDisplayName: "Service Operations",
  description: "An operation-coordination record proposing or scheduling a rail service, coordinated through the governor.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    serviceCode: str(),
    proposedBy: str(),
    dispatched: bool(),
    scheduledAt: ts(),
    scopeId: str(),
    governorId: str(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScopeCoversService = defineLink({
  apiName: "scopeCoversService",
  one: {
    object: objRailSafetyScope,
    metadata: {
      apiName: "coveredServices",
      displayName: "coveredServices",
      pluralDisplayName: "coveredServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOperation,
    metadata: {
      apiName: "coveringScope",
      displayName: "coveringScope",
      pluralDisplayName: "coveringScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scopeId",
});

export const linkInspectionEnablesRelease = defineLink({
  apiName: "inspectionEnablesRelease",
  one: {
    object: objTrackInspectionRecord,
    metadata: {
      apiName: "enabledReleases",
      displayName: "enabledReleases",
      pluralDisplayName: "enabledReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRelease,
    metadata: {
      apiName: "enablingInspection",
      displayName: "enablingInspection",
      pluralDisplayName: "enablingInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "inspectionId",
});

export const linkGovernorGatesOperation = defineLink({
  apiName: "governorGatesOperation",
  one: {
    object: objRailSafetyGovernor,
    metadata: {
      apiName: "gatedOperations",
      displayName: "gatedOperations",
      pluralDisplayName: "gatedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOperation,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkBookingBelongsToService = defineLink({
  apiName: "bookingBelongsToService",
  one: {
    object: objPassengerBooking,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOperation,
    metadata: {
      apiName: "service",
      displayName: "service",
      pluralDisplayName: "service",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkReleaseCoversAsset = defineLink({
  apiName: "releaseCoversAsset",
  one: {
    object: objMaintenanceRelease,
    metadata: {
      apiName: "scopedReleases",
      displayName: "scopedReleases",
      pluralDisplayName: "scopedReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRailSafetyScope,
    metadata: {
      apiName: "scopingScope",
      displayName: "scopingScope",
      pluralDisplayName: "scopingScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "releaseId",
});

export const actionCertifySafetyScope = defineCreateObjectAction({
  objectType: objRailSafetyScope,
  apiName: "certify-safety-scope",
  displayName: "Certify Safety Scope",
  description: "Issue or renew a safety-management-system scope for a rail operator.",
  status: "active",
  parameterConfiguration: {
    scopeId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTrackInspection = defineCreateObjectAction({
  objectType: objTrackInspectionRecord,
  apiName: "log-track-inspection",
  displayName: "Log Track Inspection",
  description: "Record a robotics-generated track inspection result.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    trackSegmentId: reqStr(),
    robotId: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcilePassengerBooking = defineCreateObjectAction({
  objectType: objPassengerBooking,
  apiName: "reconcile-passenger-booking",
  displayName: "Reconcile Passenger Booking",
  description: "Mark a passenger booking as financially reconciled.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    passengerRef: reqStr(),
    serviceCode: reqStr(),
    fareAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateServiceDispatch = defineCreateObjectAction({
  objectType: objRailSafetyGovernor,
  apiName: "gate-service-dispatch",
  displayName: "Gate Service Dispatch",
  description: "Apply a governance decision to a proposed service dispatch requiring sign-off.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governanceLevel: reqStr(),
    signOffRequired: reqBool(),
    lastReviewAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthoriseMaintenanceRelease = defineCreateObjectAction({
  objectType: objMaintenanceRelease,
  apiName: "authorise-maintenance-release",
  displayName: "Authorise Maintenance Release",
  description: "Authorise a maintenance release after verifying inspection pass status.",
  status: "active",
  parameterConfiguration: {
    releaseId: reqStr(),
    assetId: reqStr(),
    maintenanceType: reqStr(),
    inspectionPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeServiceOperation = defineCreateObjectAction({
  objectType: objServiceOperation,
  apiName: "propose-service-operation",
  displayName: "Propose Service Operation",
  description: "Create a new service operation proposal for governor review.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    serviceCode: reqStr(),
    proposedBy: reqStr(),
    dispatched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
