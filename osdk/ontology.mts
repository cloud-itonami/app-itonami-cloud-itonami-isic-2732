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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2732 under ADR-2608130100 and ADR-0093.",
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

export const objCableBatchIntake = defineObject({
  apiName: "CableBatchIntake",
  displayName: "Cable Batch Intake",
  pluralDisplayName: "Cable Batch Intakes",
  description: "A production batch of wire or cable entering the manufacturing line, tracked from raw material receipt through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    materialGrade: str(),
    intakeTimestamp: ts(),
    quantityMeters: dbl(),
    isicCode: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarnessStandardEvidence = defineObject({
  apiName: "HarnessStandardEvidence",
  displayName: "Harness Standard Evidence",
  pluralDisplayName: "Harness Standard Evidences",
  description: "A verification record confirming that a harness product meets its applicable industry or customer standard.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    evidenceUrl: str(),
    verifiedTimestamp: ts(),
    verificationScore: dbl(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndOfLineScreening = defineObject({
  apiName: "EndOfLineScreening",
  displayName: "End-of-Line Quality Screening",
  pluralDisplayName: "End-of-Line Quality Screenings",
  description: "A quality screening record capturing continuity and insulation-resistance test results for a finished cable or harness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    continuityOhms: dbl(),
    insulationResistanceMohms: dbl(),
    screeningTimestamp: ts(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTensilePullTest = defineObject({
  apiName: "RobotTensilePullTest",
  displayName: "Robot Tensile Pull Test",
  pluralDisplayName: "Robot Tensile Pull Tests",
  description: "A simulated or physical robot-driven tensile pull test verifying crimp and conductor strength for a harness assembly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pullForceNewtons: dbl(),
    elongationPercent: dbl(),
    testTimestamp: ts(),
    robotStationId: str(),
    passThresholdMet: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarnessCertificate = defineObject({
  apiName: "HarnessCertificate",
  displayName: "Harness Test Certificate",
  pluralDisplayName: "Harness Test Certificates",
  description: "A final certificate issued upon successful completion of all quality and tensile verification steps for a cable or harness product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedTimestamp: ts(),
    certifyingAuthority: str(),
    expiryDate: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A discrete phase in the manufacturing workflow (intake, assembly, screening, testing, certification) tracked via the langgraph StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    isGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsEvidence = defineLink({
  apiName: "batchContainsEvidence",
  one: {
    object: objCableBatchIntake,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarnessStandardEvidence,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchScreenedAt = defineLink({
  apiName: "batchScreenedAt",
  one: {
    object: objCableBatchIntake,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEndOfLineScreening,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningValidatedBy = defineLink({
  apiName: "screeningValidatedBy",
  one: {
    object: objEndOfLineScreening,
    metadata: {
      apiName: "tensileTests",
      displayName: "tensileTests",
      pluralDisplayName: "tensileTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotTensilePullTest,
    metadata: {
      apiName: "parentScreening",
      displayName: "parentScreening",
      pluralDisplayName: "parentScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTensileTestCertifiedBy = defineLink({
  apiName: "tensileTestCertifiedBy",
  one: {
    object: objRobotTensilePullTest,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarnessCertificate,
    metadata: {
      apiName: "parentTensileTest",
      displayName: "parentTensileTest",
      pluralDisplayName: "parentTensileTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernsBatch = defineLink({
  apiName: "phaseGovernsBatch",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "governedBatches",
      displayName: "governedBatches",
      pluralDisplayName: "governedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableBatchIntake,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCableBatch = defineCreateObjectAction({
  objectType: objCableBatchIntake,
  apiName: "register-cable-batch",
  displayName: "Register Cable Batch",
  description: "Creates a new CableBatchIntake record when raw material arrives at the plant, assigning a batch code and recording material grade and quantity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    materialGrade: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyHarnessEvidence = defineCreateObjectAction({
  objectType: objHarnessStandardEvidence,
  apiName: "verify-harness-evidence",
  displayName: "Verify Harness Standard Evidence",
  description: "Updates a HarnessStandardEvidence record with verification results, setting the verification score and marking completeness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardCode: reqStr(),
    evidenceUrl: reqStr(),
    verifiedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunEndOfLineScreening = defineCreateObjectAction({
  objectType: objEndOfLineScreening,
  apiName: "run-end-of-line-screening",
  displayName: "Run End-of-Line Screening",
  description: "Creates or updates an EndOfLineScreening record with continuity and insulation-resistance measurements from the production line.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    continuityOhms: reqDbl(),
    insulationResistanceMohms: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRobotTensileTest = defineCreateObjectAction({
  objectType: objRobotTensilePullTest,
  apiName: "execute-robot-tensile-test",
  displayName: "Execute Robot Tensile Pull Test",
  description: "Records the results of a robot-driven tensile pull test on a crimped conductor assembly, capturing force, elongation, and pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pullForceNewtons: reqDbl(),
    elongationPercent: reqDbl(),
    testTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueHarnessCertificate = defineCreateObjectAction({
  objectType: objHarnessCertificate,
  apiName: "issue-harness-certificate",
  displayName: "Issue Harness Certificate",
  description: "Issues a new HarnessCertificate when all upstream quality and tensile verification steps have passed, recording the certifying authority and expiry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedTimestamp: reqTs(),
    certifyingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transitions a ProductionPhase from in-progress to completed, recording the completion timestamp and triggering governor approval checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
