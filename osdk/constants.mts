export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yard-ops" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yard-ops-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yardops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYardOps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yard Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for gate-in, dock-door, and gate-out coordination at an automated yard, driving loading-robot missions through trailer check-in, door assignment, and dock job completion." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yard-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Trailer": "entityId",
  "DockDoor": "entityId",
  "DockJob": "entityId",
  "LoadingRobot": "entityId",
  "RobotMission": "entityId",
  "GateCheckpoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "check-in-trailer": {
    "objectType": "Trailer",
    "primaryKey": "entityId"
  },
  "assign-dock-door": {
    "objectType": "DockDoor",
    "primaryKey": "entityId"
  },
  "complete-dock-job": {
    "objectType": "DockJob",
    "primaryKey": "entityId"
  },
  "dispatch-robot-mission": {
    "objectType": "RobotMission",
    "primaryKey": "entityId"
  },
  "gate-out-trailer": {
    "objectType": "Trailer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
