import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyHarnessEvidence {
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
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    standardCode: {
      displayName: 'StandardCode';
      multiplicity: false;
      nullable: false;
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
    verificationScore: {
      displayName: 'VerificationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    verifiedTimestamp: {
      displayName: 'VerifiedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Updates a HarnessStandardEvidence record with verification results, setting the verification score and marking completeness.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly standardCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly verifiedTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a HarnessStandardEvidence record with verification results, setting the verification score and marking completeness.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyHarnessEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyHarnessEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a HarnessStandardEvidence record with verification results, setting the verification score and marking completeness.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} standardCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [verificationScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedTimestamp
 */
export interface verifyHarnessEvidence extends ActionDefinition<verifyHarnessEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyHarnessEvidence';
    description: 'Updates a HarnessStandardEvidence record with verification results, setting the verification score and marking completeness.';
    displayName: 'Verify Harness Standard Evidence';
    modifiedEntities: {
      HarnessStandardEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyHarnessEvidence.ParamsDefinition;
    rid: 'ri.action.verify-harness-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-harness-evidence';

    signatures: verifyHarnessEvidence.Signatures;
  };
  apiName: 'verifyHarnessEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-harness-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyHarnessEvidence: verifyHarnessEvidence = {
  apiName: 'verifyHarnessEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-harness-evidence',
  osdkMetadata: $osdkMetadata,
};
