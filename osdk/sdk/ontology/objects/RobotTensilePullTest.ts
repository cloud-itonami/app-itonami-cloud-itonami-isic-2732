import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EndOfLineScreening } from './EndOfLineScreening.js';
import type { HarnessCertificate } from './HarnessCertificate.js';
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

export namespace RobotTensilePullTest {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'elongationPercent'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'passThresholdMet'
    | 'pullForceNewtons'
    | 'robotStationId'
    | 'testTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificates: HarnessCertificate.ObjectSet;
    readonly parentScreening: $SingleLinkAccessor<EndOfLineScreening>;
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
     *   display name: 'ElongationPercent'
     */
    readonly elongationPercent: $PropType['double'] | undefined;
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
     *   display name: 'PassThresholdMet'
     */
    readonly passThresholdMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PullForceNewtons'
     */
    readonly pullForceNewtons: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotStationId'
     */
    readonly robotStationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestTimestamp'
     */
    readonly testTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RobotTensilePullTest, RobotTensilePullTest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotTensilePullTest.Props = keyof RobotTensilePullTest.Props,
  > = $Osdk.Instance<RobotTensilePullTest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotTensilePullTest.Props = keyof RobotTensilePullTest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RobotTensilePullTest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RobotTensilePullTest';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RobotTensilePullTest.ObjectSet;
    props: RobotTensilePullTest.Props;
    linksType: RobotTensilePullTest.Links;
    strictProps: RobotTensilePullTest.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RobotTensilePullTest';
    description: 'A simulated or physical robot-driven tensile pull test verifying crimp and conductor strength for a harness assembly.';
    displayName: 'Robot Tensile Pull Test';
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
      certificates: $ObjectMetadata.Link<HarnessCertificate, true>;
      parentScreening: $ObjectMetadata.Link<EndOfLineScreening, false>;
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
       *   display name: 'ElongationPercent'
       */
      elongationPercent: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'PassThresholdMet'
       */
      passThresholdMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PullForceNewtons'
       */
      pullForceNewtons: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotStationId'
       */
      robotStationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestTimestamp'
       */
      testTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.RobotTensilePullTest';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RobotTensilePullTest = {
  type: 'object',
  apiName: 'RobotTensilePullTest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RobotTensilePullTest',
  },
} satisfies RobotTensilePullTest & { internalDoNotUseMetadata: { rid: string } } as RobotTensilePullTest;
