import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShionomeRegimeSnapshot = defineObject({
  apiName: "ShionomeRegimeSnapshot",
  displayName: "Regime Snapshot",
  pluralDisplayName: "Regime Snapshots",
  description: "An aggregate observation of population-level flow regimes captured by the shionome_regime_observer cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeLabel: str(),
    observedAt: ts(),
    flowMagnitude: dbl(),
    isStable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShionomeFlowGraph = defineObject({
  apiName: "ShionomeFlowGraph",
  displayName: "Flow Graph",
  pluralDisplayName: "Flow Graphs",
  description: "A directed graph of flow nodes and edges representing population movement patterns across the Shionome pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphVersion: int(),
    nodeCount: int(),
    edgeCount: int(),
    lastRecomputedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminEvidenceGrade = defineObject({
  apiName: "SuiminEvidenceGrade",
  displayName: "Evidence Grade",
  pluralDisplayName: "Evidence Grades",
  description: "A population-level evidence grade assigned by the suimin_evidence_grade cell to a source of evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceIdentifier: str(),
    gradeLevel: str(),
    confidenceScore: dbl(),
    gradedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminReferralRoute = defineObject({
  apiName: "SuiminReferralRoute",
  displayName: "Referral Route",
  pluralDisplayName: "Referral Routes",
  description: "A routing decision directing a person toward local care resources, produced by the suimin_referral_router cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationCode: str(),
    urgencyLevel: int(),
    routedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuiminTreatmentSynthesis = defineObject({
  apiName: "SuiminTreatmentSynthesis",
  displayName: "Treatment Synthesis",
  pluralDisplayName: "Treatment Synthesises",
  description: "A population-level treatment summary synthesized by the suimin_treatment_synthesize cell from graded evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    summaryText: str(),
    evidenceCount: int(),
    synthesizedAt: ts(),
    disclaimerApplied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShionomeSocialPost = defineObject({
  apiName: "ShionomeSocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A governed social media post produced by the shionome_social_post cell, subject to disclaimer and signature gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    isPublished: bool(),
    signatureVerified: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegimeInformsFlowGraph = defineLink({
  apiName: "regimeInformsFlowGraph",
  one: {
    object: objShionomeRegimeSnapshot,
    metadata: {
      apiName: "flowGraphs",
      displayName: "flowGraphs",
      pluralDisplayName: "flowGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeFlowGraph,
    metadata: {
      apiName: "regimeSnapshots",
      displayName: "regimeSnapshots",
      pluralDisplayName: "regimeSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceGradedForRoute = defineLink({
  apiName: "evidenceGradedForRoute",
  one: {
    object: objSuiminEvidenceGrade,
    metadata: {
      apiName: "referralRoutes",
      displayName: "referralRoutes",
      pluralDisplayName: "referralRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminReferralRoute,
    metadata: {
      apiName: "evidenceGrades",
      displayName: "evidenceGrades",
      pluralDisplayName: "evidenceGrades",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGradedEvidenceFeedsSynthesis = defineLink({
  apiName: "gradedEvidenceFeedsSynthesis",
  one: {
    object: objSuiminEvidenceGrade,
    metadata: {
      apiName: "treatmentSyntheses",
      displayName: "treatmentSyntheses",
      pluralDisplayName: "treatmentSyntheses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminTreatmentSynthesis,
    metadata: {
      apiName: "evidenceGrades",
      displayName: "evidenceGrades",
      pluralDisplayName: "evidenceGrades",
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
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeSocialPost,
    metadata: {
      apiName: "treatmentSyntheses",
      displayName: "treatmentSyntheses",
      pluralDisplayName: "treatmentSyntheses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowGraphContextualizesRoute = defineLink({
  apiName: "flowGraphContextualizesRoute",
  one: {
    object: objShionomeFlowGraph,
    metadata: {
      apiName: "referralRoutes",
      displayName: "referralRoutes",
      pluralDisplayName: "referralRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuiminReferralRoute,
    metadata: {
      apiName: "flowGraphs",
      displayName: "flowGraphs",
      pluralDisplayName: "flowGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shionomeSuiminPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shionomeSuiminPipelineGovernedRecords",
      displayName: "shionomeSuiminPipelineGovernedRecords",
      pluralDisplayName: "shionomeSuiminPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeRegimeSnapshot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shionomeSuiminPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shionomeSuiminPipelineDomainItems",
      displayName: "shionomeSuiminPipelineDomainItems",
      pluralDisplayName: "shionomeSuiminPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShionomeRegimeSnapshot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGradeEvidenceSource = defineCreateObjectAction({
  objectType: objSuiminEvidenceGrade,
  apiName: "grade-evidence-source",
  displayName: "Grade Evidence Source",
  description: "Assigns a population-level evidence grade to a source, computing confidence and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceIdentifier: reqStr(),
    gradeLevel: reqStr(),
    confidenceScore: reqDbl(),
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
  description: "Creates a referral route directing toward local care resources based on graded evidence and flow context.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationCode: reqStr(),
    urgencyLevel: reqInt(),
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
  description: "Produces a population-level treatment summary from graded evidence, applying mandatory disclaimers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    summaryText: reqStr(),
    evidenceCount: reqInt(),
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
  description: "Publishes a social post after passing disclaimer, operator, and signature gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    isPublished: reqBool(),
    signatureVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeFlowGraph = defineCreateObjectAction({
  objectType: objShionomeFlowGraph,
  apiName: "recompute-flow-graph",
  displayName: "Recompute Flow Graph",
  description: "Triggers recomputation of the flow graph from the latest regime snapshots.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphVersion: reqInt(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
