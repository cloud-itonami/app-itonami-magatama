import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SuiminEvidenceGrade } from './SuiminEvidenceGrade.js';
import type { ShionomeSocialPost } from './ShionomeSocialPost.js';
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

export namespace SuiminTreatmentSynthesis {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'evidenceBasisCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isIndividualRecommendation'
    | 'synthesisSummary'
    | 'synthesizedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly drivingSocialPosts: ShionomeSocialPost.ObjectSet;
    readonly fedEvidenceGrade: $SingleLinkAccessor<SuiminEvidenceGrade>;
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
     *   display name: 'EvidenceBasisCount'
     */
    readonly evidenceBasisCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsIndividualRecommendation'
     */
    readonly isIndividualRecommendation: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SynthesisSummary'
     */
    readonly synthesisSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SynthesizedAt'
     */
    readonly synthesizedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SuiminTreatmentSynthesis, SuiminTreatmentSynthesis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiminTreatmentSynthesis.Props = keyof SuiminTreatmentSynthesis.Props,
  > = $Osdk.Instance<SuiminTreatmentSynthesis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuiminTreatmentSynthesis.Props = keyof SuiminTreatmentSynthesis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuiminTreatmentSynthesis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuiminTreatmentSynthesis';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuiminTreatmentSynthesis.ObjectSet;
    props: SuiminTreatmentSynthesis.Props;
    linksType: SuiminTreatmentSynthesis.Links;
    strictProps: SuiminTreatmentSynthesis.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SuiminTreatmentSynthesis';
    description: 'A synthesized population-level treatment summary produced by the suimin treatment synthesize cell, explicitly non-individual.';
    displayName: 'Suimin Treatment Synthesis';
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
      drivingSocialPosts: $ObjectMetadata.Link<ShionomeSocialPost, true>;
      fedEvidenceGrade: $ObjectMetadata.Link<SuiminEvidenceGrade, false>;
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
       *   display name: 'EvidenceBasisCount'
       */
      evidenceBasisCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsIndividualRecommendation'
       */
      isIndividualRecommendation: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SynthesisSummary'
       */
      synthesisSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SynthesizedAt'
       */
      synthesizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SuiminTreatmentSynthesis';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuiminTreatmentSynthesis = {
  type: 'object',
  apiName: 'SuiminTreatmentSynthesis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuiminTreatmentSynthesis',
  },
} satisfies SuiminTreatmentSynthesis & { internalDoNotUseMetadata: { rid: string } } as SuiminTreatmentSynthesis;
