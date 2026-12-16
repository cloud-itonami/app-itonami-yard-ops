import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTrailer = defineObject({
  apiName: "Trailer",
  displayName: "Trailer",
  pluralDisplayName: "Trailers",
  description: "A freight trailer tracked through the yard from gate-in to gate-out.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierCode: str(),
    gateInTime: ts(),
    gateOutTime: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockDoor = defineObject({
  apiName: "DockDoor",
  displayName: "Dock Door",
  pluralDisplayName: "Dock Doors",
  description: "A physical loading dock door assigned to a trailer for cargo operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    doorNumber: int(),
    isOccupied: bool(),
    lastAssignedTime: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockJob = defineObject({
  apiName: "DockJob",
  displayName: "Dock Job",
  pluralDisplayName: "Dock Jobs",
  description: "A work order linking a trailer to a dock door for loading or unloading operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadingRobot = defineObject({
  apiName: "LoadingRobot",
  displayName: "Loading Robot",
  pluralDisplayName: "Loading Robots",
  description: "An autonomous loading robot operating within the yard to handle cargo movement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotSerial: str(),
    batteryLevel: dbl(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotMission = defineObject({
  apiName: "RobotMission",
  displayName: "Robot Mission",
  pluralDisplayName: "Robot Missions",
  description: "A dispatched mission assigning a loading robot to a specific yard task.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionStatus: str(),
    dispatchedAt: ts(),
    completedAt: ts(),
    payloadWeightKg: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateCheckpoint = defineObject({
  apiName: "GateCheckpoint",
  displayName: "Gate Checkpoint",
  pluralDisplayName: "Gate Checkpoints",
  description: "A gate entry or exit point that records trailer passage events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointType: str(),
    checkpointTime: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkDockJobForTrailer = defineLink({
  apiName: "dockJobForTrailer",
  one: {
    object: objDockJob,
    metadata: {
      apiName: "trailerJobs",
      displayName: "trailerJobs",
      pluralDisplayName: "trailerJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrailer,
    metadata: {
      apiName: "dockJob",
      displayName: "dockJob",
      pluralDisplayName: "dockJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotMissionAssignedToRobot = defineLink({
  apiName: "robotMissionAssignedToRobot",
  one: {
    object: objRobotMission,
    metadata: {
      apiName: "assignedMissions",
      displayName: "assignedMissions",
      pluralDisplayName: "assignedMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadingRobot,
    metadata: {
      apiName: "robotMission",
      displayName: "robotMission",
      pluralDisplayName: "robotMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateCheckpointForTrailer = defineLink({
  apiName: "gateCheckpointForTrailer",
  one: {
    object: objGateCheckpoint,
    metadata: {
      apiName: "trailerCheckpoints",
      displayName: "trailerCheckpoints",
      pluralDisplayName: "trailerCheckpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrailer,
    metadata: {
      apiName: "gateCheckpoint",
      displayName: "gateCheckpoint",
      pluralDisplayName: "gateCheckpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotMissionForDockJob = defineLink({
  apiName: "robotMissionForDockJob",
  one: {
    object: objRobotMission,
    metadata: {
      apiName: "dockJobMissions",
      displayName: "dockJobMissions",
      pluralDisplayName: "dockJobMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDockJob,
    metadata: {
      apiName: "robotMission",
      displayName: "robotMission",
      pluralDisplayName: "robotMission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yardOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yardOpsGovernedRecords",
      displayName: "yardOpsGovernedRecords",
      pluralDisplayName: "yardOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrailer,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yardOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yardOpsDomainItems",
      displayName: "yardOpsDomainItems",
      pluralDisplayName: "yardOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrailer,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCheckInTrailer = defineCreateObjectAction({
  objectType: objTrailer,
  apiName: "check-in-trailer",
  displayName: "Check In Trailer",
  description: "Records a trailer gate-in event, setting gateInTime and marking the trailer as arrived at the yard.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    gateInTime: reqTs(),
    gateOutTime: reqTs(),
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
  description: "Assigns a trailer to a specific dock door, updating occupancy status and lastAssignedTime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    doorNumber: reqInt(),
    isOccupied: reqBool(),
    lastAssignedTime: reqTs(),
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
  description: "Marks a dock job as completed, recording the completedAt timestamp and updating job status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Dispatches a robot mission to a loading robot, setting dispatchedAt and mission status to dispatched.",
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
  description: "Records a trailer gate-out event, setting gateOutTime and updating egressPermitted status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    gateInTime: reqTs(),
    gateOutTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
