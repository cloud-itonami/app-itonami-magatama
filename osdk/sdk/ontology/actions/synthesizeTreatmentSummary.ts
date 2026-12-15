import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace synthesizeTreatmentSummary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    evidenceBasisCount: {
      displayName: 'EvidenceBasisCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isIndividualRecommendation: {
      displayName: 'IsIndividualRecommendation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    synthesisSummary: {
      displayName: 'SynthesisSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    synthesizedAt: {
      displayName: 'SynthesizedAt';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produce a population-level treatment synthesis from graded evidence, enforcing the no-individual-recommendation invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceBasisCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIndividualRecommendation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly synthesisSummary: ActionParam.PrimitiveType<'string'>;

    readonly synthesizedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a population-level treatment synthesis from graded evidence, enforcing the no-individual-recommendation invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: synthesizeTreatmentSummary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<synthesizeTreatmentSummary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a population-level treatment synthesis from graded evidence, enforcing the no-individual-recommendation invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} evidenceBasisCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIndividualRecommendation]
 * @param {ActionParam.PrimitiveType<"string">} synthesisSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} synthesizedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface synthesizeTreatmentSummary extends ActionDefinition<synthesizeTreatmentSummary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'synthesizeTreatmentSummary';
    description: 'Produce a population-level treatment synthesis from graded evidence, enforcing the no-individual-recommendation invariant.';
    displayName: 'Synthesize Treatment Summary';
    modifiedEntities: {
      SuiminTreatmentSynthesis: {
        created: true;
        modified: false;
      };
    };
    parameters: synthesizeTreatmentSummary.ParamsDefinition;
    rid: 'ri.action.synthesize-treatment-summary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'synthesize-treatment-summary';

    signatures: synthesizeTreatmentSummary.Signatures;
  };
  apiName: 'synthesizeTreatmentSummary';
  type: 'action';
  unsanitizedApiName: 'synthesize-treatment-summary';
  osdkMetadata: typeof $osdkMetadata;
}

export const synthesizeTreatmentSummary: synthesizeTreatmentSummary = {
  apiName: 'synthesizeTreatmentSummary',
  type: 'action',
  unsanitizedApiName: 'synthesize-treatment-summary',
  osdkMetadata: $osdkMetadata,
};
