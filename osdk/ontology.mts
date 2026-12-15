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
  description: "Common governed interface for cloud-itonami/app-itonami-image2metahuman under ADR-2608130100 and ADR-0093.",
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

export const objAvatarGeneratorDeclaration = defineObject({
  apiName: "AvatarGeneratorDeclaration",
  displayName: "Avatar Generator Declaration",
  pluralDisplayName: "Avatar Generator Declarations",
  description: "The top-level declaration artifact that describes the photo-to-MetaHuman avatar generation pipeline without implementing it.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    declaredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionProvenance = defineObject({
  apiName: "ExtractionProvenance",
  displayName: "Extraction Provenance",
  pluralDisplayName: "Extraction Provenances",
  description: "Provenance record capturing the source repository, revision, and file metrics from which this artifact was extracted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRevision: str(),
    sourcePath: str(),
    fileCount: int(),
    totalBytes: int(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpecification = defineObject({
  apiName: "KotodamaSpecification",
  displayName: "Kotodama Specification",
  pluralDisplayName: "Kotodama Specifications",
  description: "The kotodama.jsonld artifact that formally describes the autonomous actor behavior, inputs, and outputs of the declared avatar generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    inputModality: str(),
    outputModality: str(),
    lodsCovered: int(),
    hasFacsAnimation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClojureScriptScaffold = defineObject({
  apiName: "ClojureScriptScaffold",
  displayName: "ClojureScript Scaffold",
  pluralDisplayName: "ClojureScript Scaffolds",
  description: "The reagent + re-frame ClojureScript application scaffold that provides the build and rendering shell for the declared pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scaffoldName: str(),
    buildTool: str(),
    renderedOutput: str(),
    hasTests: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintManifest = defineObject({
  apiName: "BlueprintManifest",
  displayName: "Blueprint Manifest",
  pluralDisplayName: "Blueprint Manifests",
  description: "The blueprint.edn manifest that registers this artifact in the itonami registry with domain and classification metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    manifestName: str(),
    registryCategory: str(),
    waveNumber: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record of the extraction event from the source repository, tracking the migration event independently of the current tree state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceRepo: str(),
    sourceRevision: str(),
    migrationTimestamp: ts(),
    isVerbatim: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclaresGenerator = defineLink({
  apiName: "declaresGenerator",
  one: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaSpecification,
    metadata: {
      apiName: "declaringDeclaration",
      displayName: "declaringDeclaration",
      pluralDisplayName: "declaringDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasExtractionProvenance = defineLink({
  apiName: "hasExtractionProvenance",
  one: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionProvenance,
    metadata: {
      apiName: "declaredArtifact",
      displayName: "declaredArtifact",
      pluralDisplayName: "declaredArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsScaffold = defineLink({
  apiName: "containsScaffold",
  one: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "scaffolds",
      displayName: "scaffolds",
      pluralDisplayName: "scaffolds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClojureScriptScaffold,
    metadata: {
      apiName: "containingDeclaration",
      displayName: "containingDeclaration",
      pluralDisplayName: "containingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegisteredByManifest = defineLink({
  apiName: "registeredByManifest",
  one: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintManifest,
    metadata: {
      apiName: "registeredDeclaration",
      displayName: "registeredDeclaration",
      pluralDisplayName: "registeredDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratedFrom = defineLink({
  apiName: "migratedFrom",
  one: {
    object: objExtractionProvenance,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "sourceProvenance",
      displayName: "sourceProvenance",
      pluralDisplayName: "sourceProvenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateDeclaration = defineCreateObjectAction({
  objectType: objAvatarGeneratorDeclaration,
  apiName: "validate-declaration",
  displayName: "Validate Declaration",
  description: "Validates the structural integrity and ISIC Rev.5 classification of an avatar generator declaration against the registry schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationName: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordExtraction = defineCreateObjectAction({
  objectType: objExtractionProvenance,
  apiName: "record-extraction",
  displayName: "Record Extraction",
  description: "Creates or updates an extraction provenance record capturing source repository, revision, and file metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRevision: reqStr(),
    sourcePath: reqStr(),
    fileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateKotodamaSpec = defineCreateObjectAction({
  objectType: objKotodamaSpecification,
  apiName: "update-kotodama-spec",
  displayName: "Update Kotodama Specification",
  description: "Updates the kotodama.jsonld specification with new input/output modality declarations or LOD coverage changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    inputModality: reqStr(),
    outputModality: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintManifest,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Registers or updates a blueprint manifest in the itonami registry catalog with domain and classification metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestId: reqStr(),
    manifestName: reqStr(),
    registryCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "archive-migration",
  displayName: "Archive Migration",
  description: "Archives a migration record, marking it as historical provenance that is no longer active in the current tree.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceRepo: reqStr(),
    sourceRevision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
