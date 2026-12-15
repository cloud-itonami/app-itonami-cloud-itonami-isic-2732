export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2732" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-273-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wirecableharnessmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2732" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cable & Harness Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2732 wire/cable/harness manufacturing covering batch intake, harness-standard evidence verification, end-of-line quality screening, robot tensile-pull-test simulation, and cert" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wire-cable-harness-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CableBatchIntake": "entityId",
  "HarnessStandardEvidence": "entityId",
  "EndOfLineScreening": "entityId",
  "RobotTensilePullTest": "entityId",
  "HarnessCertificate": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cable-batch": {
    "objectType": "CableBatchIntake",
    "primaryKey": "entityId"
  },
  "verify-harness-evidence": {
    "objectType": "HarnessStandardEvidence",
    "primaryKey": "entityId"
  },
  "run-end-of-line-screening": {
    "objectType": "EndOfLineScreening",
    "primaryKey": "entityId"
  },
  "execute-robot-tensile-test": {
    "objectType": "RobotTensilePullTest",
    "primaryKey": "entityId"
  },
  "issue-harness-certificate": {
    "objectType": "HarnessCertificate",
    "primaryKey": "entityId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
