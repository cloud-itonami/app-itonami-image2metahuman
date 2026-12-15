import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationName: {
      displayName: 'DeclarationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    domainSlug: {
      displayName: 'DomainSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicRev5Code: {
      displayName: 'IsicRev5Code';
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
  };

  /**
   * Validates the structural integrity and ISIC Rev.5 classification of an avatar generator declaration against the registry schema.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationName: ActionParam.PrimitiveType<'string'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly domainSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates the structural integrity and ISIC Rev.5 classification of an avatar generator declaration against the registry schema.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates the structural integrity and ISIC Rev.5 classification of an avatar generator declaration against the registry schema.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"string">} domainSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateDeclaration extends ActionDefinition<validateDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateDeclaration';
    description: 'Validates the structural integrity and ISIC Rev.5 classification of an avatar generator declaration against the registry schema.';
    displayName: 'Validate Declaration';
    modifiedEntities: {
      AvatarGeneratorDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: validateDeclaration.ParamsDefinition;
    rid: 'ri.action.validate-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-declaration';

    signatures: validateDeclaration.Signatures;
  };
  apiName: 'validateDeclaration';
  type: 'action';
  unsanitizedApiName: 'validate-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateDeclaration: validateDeclaration = {
  apiName: 'validateDeclaration',
  type: 'action',
  unsanitizedApiName: 'validate-declaration',
  osdkMetadata: $osdkMetadata,
};
