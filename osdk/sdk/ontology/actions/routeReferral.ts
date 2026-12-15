import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationType: {
      displayName: 'DestinationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclaimerAcknowledged: {
      displayName: 'DisclaimerAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    routedAt: {
      displayName: 'RoutedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a referral route to local care resources after passing the suimin disclaimer gate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationType: ActionParam.PrimitiveType<'string'>;

    readonly disclaimerAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly routedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a referral route to local care resources after passing the suimin disclaimer gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a referral route to local care resources after passing the suimin disclaimer gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationType
 * @param {ActionParam.PrimitiveType<"boolean">} [disclaimerAcknowledged]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} routedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeReferral extends ActionDefinition<routeReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeReferral';
    description: 'Create a referral route to local care resources after passing the suimin disclaimer gate.';
    displayName: 'Route Referral';
    modifiedEntities: {
      SuiminReferralRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: routeReferral.ParamsDefinition;
    rid: 'ri.action.route-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-referral';

    signatures: routeReferral.Signatures;
  };
  apiName: 'routeReferral';
  type: 'action';
  unsanitizedApiName: 'route-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeReferral: routeReferral = {
  apiName: 'routeReferral',
  type: 'action',
  unsanitizedApiName: 'route-referral',
  osdkMetadata: $osdkMetadata,
};
