import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gradeEvidenceSource {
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
    gradedAt: {
      displayName: 'GradedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    gradeLevel: {
      displayName: 'GradeLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresCorroboration: {
      displayName: 'RequiresCorroboration';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceCount: {
      displayName: 'SourceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assign or update an evidence grade for a source based on corroboration count and recency checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gradedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly gradeLevel: ActionParam.PrimitiveType<'string'>;

    readonly requiresCorroboration?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or update an evidence grade for a source based on corroboration count and recency checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gradeEvidenceSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gradeEvidenceSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or update an evidence grade for a source based on corroboration count and recency checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} gradedAt
 * @param {ActionParam.PrimitiveType<"string">} gradeLevel
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresCorroboration]
 * @param {ActionParam.PrimitiveType<"integer">} sourceCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gradeEvidenceSource extends ActionDefinition<gradeEvidenceSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gradeEvidenceSource';
    description: 'Assign or update an evidence grade for a source based on corroboration count and recency checks.';
    displayName: 'Grade Evidence Source';
    modifiedEntities: {
      SuiminEvidenceGrade: {
        created: true;
        modified: false;
      };
    };
    parameters: gradeEvidenceSource.ParamsDefinition;
    rid: 'ri.action.grade-evidence-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grade-evidence-source';

    signatures: gradeEvidenceSource.Signatures;
  };
  apiName: 'gradeEvidenceSource';
  type: 'action';
  unsanitizedApiName: 'grade-evidence-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const gradeEvidenceSource: gradeEvidenceSource = {
  apiName: 'gradeEvidenceSource',
  type: 'action',
  unsanitizedApiName: 'grade-evidence-source',
  osdkMetadata: $osdkMetadata,
};
