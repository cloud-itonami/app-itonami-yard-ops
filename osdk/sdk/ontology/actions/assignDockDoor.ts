import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignDockDoor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTrailerId: {
      displayName: 'AssignedTrailerId';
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
    doorNumber: {
      displayName: 'DoorNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAssigned: {
      displayName: 'IsAssigned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAssignmentTimestamp: {
      displayName: 'LastAssignmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Assigns a trailer to a dock door, updating the assignment status and linked trailer reference.
   */
  export interface Params {
    readonly assignedTrailerId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doorNumber: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAssigned: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAssignmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a trailer to a dock door, updating the assignment status and linked trailer reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignDockDoor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignDockDoor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a trailer to a dock door, updating the assignment status and linked trailer reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedTrailerId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} doorNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAssigned
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssignmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignDockDoor extends ActionDefinition<assignDockDoor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignDockDoor';
    description: 'Assigns a trailer to a dock door, updating the assignment status and linked trailer reference.';
    displayName: 'Assign Dock Door';
    modifiedEntities: {
      DockDoor: {
        created: true;
        modified: false;
      };
    };
    parameters: assignDockDoor.ParamsDefinition;
    rid: 'ri.action.assign-dock-door';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-dock-door';

    signatures: assignDockDoor.Signatures;
  };
  apiName: 'assignDockDoor';
  type: 'action';
  unsanitizedApiName: 'assign-dock-door';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignDockDoor: assignDockDoor = {
  apiName: 'assignDockDoor',
  type: 'action',
  unsanitizedApiName: 'assign-dock-door',
  osdkMetadata: $osdkMetadata,
};
