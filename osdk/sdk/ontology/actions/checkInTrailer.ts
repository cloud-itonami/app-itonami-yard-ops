import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkInTrailer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierCode: {
      displayName: 'CarrierCode';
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
    gateInTimestamp: {
      displayName: 'GateInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    gateOutTimestamp: {
      displayName: 'GateOutTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCheckInComplete: {
      displayName: 'IsCheckInComplete';
      multiplicity: false;
      nullable: true;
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
   * Records the gate-in event for a trailer, setting the gate-in timestamp and marking check-in as complete.
   */
  export interface Params {
    readonly carrierCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly gateOutTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCheckInComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the gate-in event for a trailer, setting the gate-in timestamp and marking check-in as complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkInTrailer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkInTrailer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the gate-in event for a trailer, setting the gate-in timestamp and marking check-in as complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} carrierCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} gateInTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} gateOutTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCheckInComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkInTrailer extends ActionDefinition<checkInTrailer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkInTrailer';
    description: 'Records the gate-in event for a trailer, setting the gate-in timestamp and marking check-in as complete.';
    displayName: 'Check In Trailer';
    modifiedEntities: {
      Trailer: {
        created: true;
        modified: false;
      };
    };
    parameters: checkInTrailer.ParamsDefinition;
    rid: 'ri.action.check-in-trailer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-in-trailer';

    signatures: checkInTrailer.Signatures;
  };
  apiName: 'checkInTrailer';
  type: 'action';
  unsanitizedApiName: 'check-in-trailer';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkInTrailer: checkInTrailer = {
  apiName: 'checkInTrailer',
  type: 'action',
  unsanitizedApiName: 'check-in-trailer',
  osdkMetadata: $osdkMetadata,
};
