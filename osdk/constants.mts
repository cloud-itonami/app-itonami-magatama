export const REPO_FULL_NAME = "cloud-itonami/app-itonami-magatama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-magatama-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.magatamaflowevidence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMagatama" as const;
export const ONTOLOGY_DISPLAY_NAME = "Magatama Flow & Evidence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Shionome flow-analysis and Suimin evidence pipeline within the Tamaki artificial organism, governing regime observation, evidence grading, and referral routing without individual diag" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/magatama-flow-evidence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShionomeFlowGraph": "entityId",
  "ShionomeRegimeSnapshot": "entityId",
  "SuiminEvidenceGrade": "entityId",
  "SuiminReferralRoute": "entityId",
  "ShionomeSocialPost": "entityId",
  "SuiminTreatmentSynthesis": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "recompute-flow-graph": {
    "objectType": "ShionomeFlowGraph",
    "primaryKey": "entityId"
  },
  "grade-evidence-source": {
    "objectType": "SuiminEvidenceGrade",
    "primaryKey": "entityId"
  },
  "route-referral": {
    "objectType": "SuiminReferralRoute",
    "primaryKey": "entityId"
  },
  "synthesize-treatment-summary": {
    "objectType": "SuiminTreatmentSynthesis",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "ShionomeSocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
