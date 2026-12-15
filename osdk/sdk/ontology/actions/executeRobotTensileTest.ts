import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRobotTensileTest {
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
    elongationPercent: {
      displayName: 'ElongationPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    passThresholdMet: {
      displayName: 'PassThresholdMet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pullForceNewtons: {
      displayName: 'PullForceNewtons';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    robotStationId: {
      displayName: 'RobotStationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testTimestamp: {
      displayName: 'TestTimestamp';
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
   * Records the results of a robot-driven tensile pull test on a crimped conductor assembly, capturing force, elongation, and pass/fail status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elongationPercent: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passThresholdMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pullForceNewtons: ActionParam.PrimitiveType<'double'>;

    readonly robotStationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the results of a robot-driven tensile pull test on a crimped conductor assembly, capturing force, elongation, and pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRobotTensileTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRobotTensileTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the results of a robot-driven tensile pull test on a crimped conductor assembly, capturing force, elongation, and pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} elongationPercent
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [passThresholdMet]
 * @param {ActionParam.PrimitiveType<"double">} pullForceNewtons
 * @param {ActionParam.PrimitiveType<"string">} [robotStationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} testTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRobotTensileTest extends ActionDefinition<executeRobotTensileTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRobotTensileTest';
    description: 'Records the results of a robot-driven tensile pull test on a crimped conductor assembly, capturing force, elongation, and pass/fail status.';
    displayName: 'Execute Robot Tensile Pull Test';
    modifiedEntities: {
      RobotTensilePullTest: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRobotTensileTest.ParamsDefinition;
    rid: 'ri.action.execute-robot-tensile-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-robot-tensile-test';

    signatures: executeRobotTensileTest.Signatures;
  };
  apiName: 'executeRobotTensileTest';
  type: 'action';
  unsanitizedApiName: 'execute-robot-tensile-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRobotTensileTest: executeRobotTensileTest = {
  apiName: 'executeRobotTensileTest',
  type: 'action',
  unsanitizedApiName: 'execute-robot-tensile-test',
  osdkMetadata: $osdkMetadata,
};
