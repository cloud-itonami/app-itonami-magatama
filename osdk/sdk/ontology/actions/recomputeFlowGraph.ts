import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeFlowGraph {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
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
    graphVersion: {
      displayName: 'GraphVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastRecomputedAt: {
      displayName: 'LastRecomputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Triggers recomputation of the flow graph from the latest regime snapshots.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphVersion: ActionParam.PrimitiveType<'integer'>;

    readonly lastRecomputedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers recomputation of the flow graph from the latest regime snapshots.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeFlowGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeFlowGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers recomputation of the flow graph from the latest regime snapshots.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} graphVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRecomputedAt]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeFlowGraph extends ActionDefinition<recomputeFlowGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeFlowGraph';
    description: 'Triggers recomputation of the flow graph from the latest regime snapshots.';
    displayName: 'Recompute Flow Graph';
    modifiedEntities: {
      ShionomeFlowGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeFlowGraph.ParamsDefinition;
    rid: 'ri.action.recompute-flow-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-flow-graph';

    signatures: recomputeFlowGraph.Signatures;
  };
  apiName: 'recomputeFlowGraph';
  type: 'action';
  unsanitizedApiName: 'recompute-flow-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeFlowGraph: recomputeFlowGraph = {
  apiName: 'recomputeFlowGraph',
  type: 'action',
  unsanitizedApiName: 'recompute-flow-graph',
  osdkMetadata: $osdkMetadata,
};
