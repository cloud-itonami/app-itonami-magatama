import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShionomeRegimeSnapshot } from './ShionomeRegimeSnapshot.js';
import type { SuiminReferralRoute } from './SuiminReferralRoute.js';
import type { SuiminTreatmentSynthesis } from './SuiminTreatmentSynthesis.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SuiminEvidenceGrade {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'gradedAt'
    | 'gradeLevel'
    | 'requiresCorroboration'
    | 'sourceCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly feedingSyntheses: SuiminTreatmentSynthesis.ObjectSet;
    readonly informingRegimeSnapshot: $SingleLinkAccessor<ShionomeRegimeSnapshot>;
    readonly supportingReferralRoutes: SuiminReferralRoute.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradedAt'
     */
    readonly gradedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradeLevel'
     */
    readonly gradeLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresCorroboration'
     */
    readonly requiresCorroboration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCount'
     */
    readonly sourceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SuiminEvidenceGrade, SuiminEvidenceGrade.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiminEvidenceGrade.Props = keyof SuiminEvidenceGrade.Props,
  > = $Osdk.Instance<SuiminEvidenceGrade, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiminEvidenceGrade.Props = keyof SuiminEvidenceGrade.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuiminEvidenceGrade extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuiminEvidenceGrade';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuiminEvidenceGrade.ObjectSet;
    props: SuiminEvidenceGrade.Props;
    linksType: SuiminEvidenceGrade.Links;
    strictProps: SuiminEvidenceGrade.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SuiminEvidenceGrade';
    description: 'A population-level evidence grade assigned to a source or claim by the suimin evidence grade cell.';
    displayName: 'Suimin Evidence Grade';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      feedingSyntheses: $ObjectMetadata.Link<SuiminTreatmentSynthesis, true>;
      informingRegimeSnapshot: $ObjectMetadata.Link<ShionomeRegimeSnapshot, false>;
      supportingReferralRoutes: $ObjectMetadata.Link<SuiminReferralRoute, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradedAt'
       */
      gradedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradeLevel'
       */
      gradeLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresCorroboration'
       */
      requiresCorroboration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCount'
       */
      sourceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SuiminEvidenceGrade';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuiminEvidenceGrade = {
  type: 'object',
  apiName: 'SuiminEvidenceGrade',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuiminEvidenceGrade',
  },
} satisfies SuiminEvidenceGrade & { internalDoNotUseMetadata: { rid: string } } as SuiminEvidenceGrade;
