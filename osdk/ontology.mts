import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-magatama under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShionomeFlowGraph = defineObject({
  apiName: "ShionomeFlowGraph",
  displayName: "Shionome Flow Graph",
  pluralDisplayName: "Shionome Flow Graphs",
  description: "A directed graph of flow states and transitions observed by the magatama organ, representing aggregate regime dynamics across the Tamaki organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphVersion: str(),
    nodeCount: int(),
    edgeCount: int(),
    lastComputedAt: ts(),
    isStable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShionomeRegimeSnapshot = defineObject({
  apiName: "ShionomeRegimeSnapshot",
  displayName: "Shionome Regime Snapshot",
  pluralDisplayName: "Shionome Regime Snapshots",
  description: "An aggregate observation of population-level regime state captured by the regime observer cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeLabel: str(),
    confidenceScore: dbl(),
    observedAt: ts(),
    isAnomalous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminEvidenceGrade = defineObject({
  apiName: "SuiminEvidenceGrade",
  displayName: "Suimin Evidence Grade",
  pluralDisplayName: "Suimin Evidence Grades",
  description: "A population-level evidence grade assigned to a source or claim by the suimin evidence grade cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gradeLevel: str(),
    sourceCount: int(),
    gradedAt: ts(),
    requiresCorroboration: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminReferralRoute = defineObject({
  apiName: "SuiminReferralRoute",
  displayName: "Suimin Referral Route",
  pluralDisplayName: "Suimin Referral Routes",
  description: "A routing decision directing a person toward local care resources, governed by the suimin referral router cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationType: str(),
    urgencyLevel: str(),
    routedAt: ts(),
    disclaimerAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShionomeSocialPost = defineObject({
  apiName: "ShionomeSocialPost",
  displayName: "Shionome Social Post",
  pluralDisplayName: "Shionome Social Posts",
  description: "A published social communication artifact produced by the shionome social post cell, subject to disclaimer and signature gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    publishedAt: ts(),
    hasDisclaimer: bool(),
    signatureVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminTreatmentSynthesis = defineObject({
  apiName: "SuiminTreatmentSynthesis",
  displayName: "Suimin Treatment Synthesis",
  pluralDisplayName: "Suimin Treatment Synthesises",
  description: "A synthesized population-level treatment summary produced by the suimin treatment synthesize cell, explicitly non-individual.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    synthesisSummary: str(),
    evidenceBasisCount: int(),
    synthesizedAt: ts(),
    isIndividualRecommendation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlowGraphContainsRegime = defineLink({
  apiName: "flowGraphContainsRegime",
  one: {
    object: objShionomeFlowGraph,
    metadata: {
      apiName: "regimeSnapshots",
      displayName: "regimeSnapshots",
      pluralDisplayName: "regimeSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeRegimeSnapshot,
    metadata: {
      apiName: "containingFlowGraph",
      displayName: "containingFlowGraph",
      pluralDisplayName: "containingFlowGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegimeSnapshotInformsEvidence = defineLink({
  apiName: "regimeSnapshotInformsEvidence",
  one: {
    object: objShionomeRegimeSnapshot,
    metadata: {
      apiName: "informedEvidenceGrades",
      displayName: "informedEvidenceGrades",
      pluralDisplayName: "informedEvidenceGrades",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminEvidenceGrade,
    metadata: {
      apiName: "informingRegimeSnapshot",
      displayName: "informingRegimeSnapshot",
      pluralDisplayName: "informingRegimeSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceGradeSupportsReferral = defineLink({
  apiName: "evidenceGradeSupportsReferral",
  one: {
    object: objSuiminEvidenceGrade,
    metadata: {
      apiName: "supportingReferralRoutes",
      displayName: "supportingReferralRoutes",
      pluralDisplayName: "supportingReferralRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminReferralRoute,
    metadata: {
      apiName: "supportedEvidenceGrade",
      displayName: "supportedEvidenceGrade",
      pluralDisplayName: "supportedEvidenceGrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceGradeFeedsSynthesis = defineLink({
  apiName: "evidenceGradeFeedsSynthesis",
  one: {
    object: objSuiminEvidenceGrade,
    metadata: {
      apiName: "feedingSyntheses",
      displayName: "feedingSyntheses",
      pluralDisplayName: "feedingSyntheses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminTreatmentSynthesis,
    metadata: {
      apiName: "fedEvidenceGrade",
      displayName: "fedEvidenceGrade",
      pluralDisplayName: "fedEvidenceGrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSynthesisDrivesSocialPost = defineLink({
  apiName: "synthesisDrivesSocialPost",
  one: {
    object: objSuiminTreatmentSynthesis,
    metadata: {
      apiName: "drivingSocialPosts",
      displayName: "drivingSocialPosts",
      pluralDisplayName: "drivingSocialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeSocialPost,
    metadata: {
      apiName: "drivenSynthesis",
      displayName: "drivenSynthesis",
      pluralDisplayName: "drivenSynthesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecomputeFlowGraph = defineCreateObjectAction({
  objectType: objShionomeFlowGraph,
  apiName: "recompute-flow-graph",
  displayName: "Recompute Flow Graph",
  description: "Trigger recomputation of the flow graph topology and transition weights from the latest regime observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphVersion: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGradeEvidenceSource = defineCreateObjectAction({
  objectType: objSuiminEvidenceGrade,
  apiName: "grade-evidence-source",
  displayName: "Grade Evidence Source",
  description: "Assign or update an evidence grade for a source based on corroboration count and recency checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gradeLevel: reqStr(),
    sourceCount: reqInt(),
    gradedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteReferral = defineCreateObjectAction({
  objectType: objSuiminReferralRoute,
  apiName: "route-referral",
  displayName: "Route Referral",
  description: "Create a referral route to local care resources after passing the suimin disclaimer gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationType: reqStr(),
    urgencyLevel: reqStr(),
    routedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSynthesizeTreatmentSummary = defineCreateObjectAction({
  objectType: objSuiminTreatmentSynthesis,
  apiName: "synthesize-treatment-summary",
  displayName: "Synthesize Treatment Summary",
  description: "Produce a population-level treatment synthesis from graded evidence, enforcing the no-individual-recommendation invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    synthesisSummary: reqStr(),
    evidenceBasisCount: reqInt(),
    synthesizedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objShionomeSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publish a social communication artifact after verifying disclaimer presence and operator signature gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    publishedAt: reqTs(),
    hasDisclaimer: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
