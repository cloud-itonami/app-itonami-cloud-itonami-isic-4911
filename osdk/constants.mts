export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4911" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-491-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiisic4911" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4911" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Passenger Rail Transport" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4911 passenger rail transport covering safety-management scope, robotics-assisted inspection, booking reconciliation, and rail safety governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-isic-4911-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RailSafetyScope": "scopeId",
  "TrackInspectionRecord": "inspectionId",
  "PassengerBooking": "bookingId",
  "RailSafetyGovernor": "governorId",
  "MaintenanceRelease": "releaseId",
  "ServiceOperation": "operationId"
} as const;
export const ACTION_BINDINGS = {
  "certify-safety-scope": {
    "objectType": "RailSafetyScope",
    "primaryKey": "scopeId"
  },
  "log-track-inspection": {
    "objectType": "TrackInspectionRecord",
    "primaryKey": "inspectionId"
  },
  "reconcile-passenger-booking": {
    "objectType": "PassengerBooking",
    "primaryKey": "bookingId"
  },
  "gate-service-dispatch": {
    "objectType": "RailSafetyGovernor",
    "primaryKey": "governorId"
  },
  "authorise-maintenance-release": {
    "objectType": "MaintenanceRelease",
    "primaryKey": "releaseId"
  },
  "propose-service-operation": {
    "objectType": "ServiceOperation",
    "primaryKey": "operationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
