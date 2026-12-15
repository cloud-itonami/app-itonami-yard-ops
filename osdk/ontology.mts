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
  description: "Common governed interface for cloud-itonami/app-itonami-yard-ops under ADR-2608130100 and ADR-0093.",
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

export const objTrailer = defineObject({
  apiName: "Trailer",
  displayName: "Trailer",
  pluralDisplayName: "Trailers",
  description: "A trailer arriving at or departing from the yard, tracked through gate-in and gate-out checkpoints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierCode: str(),
    gateInTimestamp: ts(),
    gateOutTimestamp: ts(),
    isCheckInComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockDoor = defineObject({
  apiName: "DockDoor",
  displayName: "Dock Door",
  pluralDisplayName: "Dock Doors",
  description: "A physical dock door at the yard facility that can be assigned to a trailer for loading or unloading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    doorNumber: int(),
    isAssigned: bool(),
    assignedTrailerId: str(),
    lastAssignmentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockJob = defineObject({
  apiName: "DockJob",
  displayName: "Dock Job",
  pluralDisplayName: "Dock Jobs",
  description: "A unit of work at a dock door, encompassing loading or unloading operations coordinated with robot missions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobType: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    priority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadingRobot = defineObject({
  apiName: "LoadingRobot",
  displayName: "Loading Robot",
  pluralDisplayName: "Loading Robots",
  description: "An autonomous loading robot that performs material handling missions within the yard.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCode: str(),
    batteryLevel: dbl(),
    isMissionActive: bool(),
    lastMaintenanceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotMission = defineObject({
  apiName: "RobotMission",
  displayName: "Robot Mission",
  pluralDisplayName: "Robot Missions",
  description: "A dispatched mission assigned to a loading robot to support a dock job operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionStatus: str(),
    dispatchedAt: ts(),
    completedAt: ts(),
    payloadWeightKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateCheckpoint = defineObject({
  apiName: "GateCheckpoint",
  displayName: "Gate Checkpoint",
  pluralDisplayName: "Gate Checkpoints",
  description: "A gate checkpoint (entry or exit) at the yard facility that controls trailer flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointType: str(),
    checkpointNumber: int(),
    isOperational: bool(),
    lastInspectionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTrailerAssignedToDockDoor = defineLink({
  apiName: "trailerAssignedToDockDoor",
  one: {
    object: objTrailer,
    metadata: {
      apiName: "assignedDockDoors",
      displayName: "assignedDockDoors",
      pluralDisplayName: "assignedDockDoors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDockDoor,
    metadata: {
      apiName: "assignedTrailers",
      displayName: "assignedTrailers",
      pluralDisplayName: "assignedTrailers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDockDoorHasDockJob = defineLink({
  apiName: "dockDoorHasDockJob",
  one: {
    object: objDockDoor,
    metadata: {
      apiName: "dockJobs",
      displayName: "dockJobs",
      pluralDisplayName: "dockJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDockJob,
    metadata: {
      apiName: "dockDoor",
      displayName: "dockDoor",
      pluralDisplayName: "dockDoor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDockJobAssignedToRobotMission = defineLink({
  apiName: "dockJobAssignedToRobotMission",
  one: {
    object: objDockJob,
    metadata: {
      apiName: "robotMissions",
      displayName: "robotMissions",
      pluralDisplayName: "robotMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotMission,
    metadata: {
      apiName: "dockJob",
      displayName: "dockJob",
      pluralDisplayName: "dockJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotMissionExecutedByRobot = defineLink({
  apiName: "robotMissionExecutedByRobot",
  one: {
    object: objLoadingRobot,
    metadata: {
      apiName: "robotMissions",
      displayName: "robotMissions",
      pluralDisplayName: "robotMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotMission,
    metadata: {
      apiName: "executingRobot",
      displayName: "executingRobot",
      pluralDisplayName: "executingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrailerPassedThroughCheckpoint = defineLink({
  apiName: "trailerPassedThroughCheckpoint",
  one: {
    object: objTrailer,
    metadata: {
      apiName: "passedCheckpoints",
      displayName: "passedCheckpoints",
      pluralDisplayName: "passedCheckpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateCheckpoint,
    metadata: {
      apiName: "trailers",
      displayName: "trailers",
      pluralDisplayName: "trailers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCheckInTrailer = defineCreateObjectAction({
  objectType: objTrailer,
  apiName: "check-in-trailer",
  displayName: "Check In Trailer",
  description: "Records the gate-in event for a trailer, setting the gate-in timestamp and marking check-in as complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    gateInTimestamp: reqTs(),
    gateOutTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignDockDoor = defineCreateObjectAction({
  objectType: objDockDoor,
  apiName: "assign-dock-door",
  displayName: "Assign Dock Door",
  description: "Assigns a trailer to a dock door, updating the assignment status and linked trailer reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    doorNumber: reqInt(),
    isAssigned: reqBool(),
    assignedTrailerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDockJob = defineCreateObjectAction({
  objectType: objDockJob,
  apiName: "complete-dock-job",
  displayName: "Complete Dock Job",
  description: "Marks a dock job as completed, recording the completion timestamp and updating job status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobType: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotMission = defineCreateObjectAction({
  objectType: objRobotMission,
  apiName: "dispatch-robot-mission",
  displayName: "Dispatch Robot Mission",
  description: "Dispatches a robot mission to a loading robot, setting the dispatch timestamp and mission status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionStatus: reqStr(),
    dispatchedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateOutTrailer = defineCreateObjectAction({
  objectType: objTrailer,
  apiName: "gate-out-trailer",
  displayName: "Gate Out Trailer",
  description: "Records the gate-out event for a trailer, setting the gate-out timestamp to finalize yard presence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    gateInTimestamp: reqTs(),
    gateOutTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
