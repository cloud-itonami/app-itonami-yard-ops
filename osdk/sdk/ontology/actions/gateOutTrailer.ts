import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateOutTrailer {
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
   * Records the gate-out event for a trailer, setting the gate-out timestamp to finalize yard presence.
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
     * Records the gate-out event for a trailer, setting the gate-out timestamp to finalize yard presence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateOutTrailer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateOutTrailer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the gate-out event for a trailer, setting the gate-out timestamp to finalize yard presence.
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
export interface gateOutTrailer extends ActionDefinition<gateOutTrailer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateOutTrailer';
    description: 'Records the gate-out event for a trailer, setting the gate-out timestamp to finalize yard presence.';
    displayName: 'Gate Out Trailer';
    modifiedEntities: {
      Trailer: {
        created: true;
        modified: false;
      };
    };
    parameters: gateOutTrailer.ParamsDefinition;
    rid: 'ri.action.gate-out-trailer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-out-trailer';

    signatures: gateOutTrailer.Signatures;
  };
  apiName: 'gateOutTrailer';
  type: 'action';
  unsanitizedApiName: 'gate-out-trailer';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateOutTrailer: gateOutTrailer = {
  apiName: 'gateOutTrailer',
  type: 'action',
  unsanitizedApiName: 'gate-out-trailer',
  osdkMetadata: $osdkMetadata,
};
