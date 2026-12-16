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

export const objAvatarGeneratorDeclaration = defineObject({
  apiName: "AvatarGeneratorDeclaration",
  displayName: "Avatar Generator Declaration",
  pluralDisplayName: "Avatar Generator Declarations",
  description: "A formal claim describing an autonomous actor that takes a photograph and produces a MetaHuman DNA calibration with FACS facial animation, LOD0–LOD3 meshes, and multi-layer skin SS",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationName: str(),
    isicRev5Code: str(),
    domainCategory: str(),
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

export const objBlueprintManifest = defineObject({
  apiName: "BlueprintManifest",
  displayName: "Blueprint Manifest",
  pluralDisplayName: "Blueprint Manifests",
  description: "Top-level blueprint.edn manifest that anchors the declaration within the itonami-lib schema and links to ISIC classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainKey: str(),
    registeredAt: ts(),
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

export const objExtractionProvenance = defineObject({
  apiName: "ExtractionProvenance",
  displayName: "Extraction Provenance",
  pluralDisplayName: "Extraction Provenances",
  description: "Record of verbatim extraction from a source repository, capturing source revision, file count, and byte size.",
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

export const objKotodamaSpecification = defineObject({
  apiName: "KotodamaSpecification",
  displayName: "Kotodama Specification",
  pluralDisplayName: "Kotodama Specifications",
  description: "S-form OaC specification describing the autonomous actor behavior, constraints, and governance rules for the avatar generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    actorBehavior: str(),
    constraintCount: int(),
    lastUpdated: ts(),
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

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record of a repository migration event, tracking source, destination, and integrity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceRepo: str(),
    destinationRepo: str(),
    migrationWave: int(),
    migratedAt: ts(),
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

export const objClojureScriptScaffold = defineObject({
  apiName: "ClojureScriptScaffold",
  displayName: "ClojureScript Scaffold",
  pluralDisplayName: "ClojureScript Scaffolds",
  description: "Reagent + re-frame ClojureScript application scaffold entry point, tracking build tooling and rendered output state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scaffoldName: str(),
    buildTool: str(),
    renderedOutput: str(),
    frameworkMigrated: bool(),
    lastBuildAt: ts(),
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

export const linkBlueprintAnchorsDeclaration = defineLink({
  apiName: "blueprintAnchorsDeclaration",
  one: {
    object: objBlueprintManifest,
    metadata: {
      apiName: "anchoredDeclarations",
      displayName: "anchoredDeclarations",
      pluralDisplayName: "anchoredDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "anchorBlueprint",
      displayName: "anchorBlueprint",
      pluralDisplayName: "anchorBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationHasProvenance = defineLink({
  apiName: "declarationHasProvenance",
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
      apiName: "sourceDeclaration",
      displayName: "sourceDeclaration",
      pluralDisplayName: "sourceDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclarationGovernsSpecification = defineLink({
  apiName: "declarationGovernsSpecification",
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
      apiName: "governingDeclaration",
      displayName: "governingDeclaration",
      pluralDisplayName: "governingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationCarriesDeclaration = defineLink({
  apiName: "migrationCarriesDeclaration",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "carriedDeclarations",
      displayName: "carriedDeclarations",
      pluralDisplayName: "carriedDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "carryingMigration",
      displayName: "carryingMigration",
      pluralDisplayName: "carryingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScaffoldImplementsDeclaration = defineLink({
  apiName: "scaffoldImplementsDeclaration",
  one: {
    object: objClojureScriptScaffold,
    metadata: {
      apiName: "implementedDeclarations",
      displayName: "implementedDeclarations",
      pluralDisplayName: "implementedDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "implementingScaffold",
      displayName: "implementingScaffold",
      pluralDisplayName: "implementingScaffold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "image2metahumanAvatarDeclarationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "image2metahumanAvatarDeclarationGovernedRecords",
      displayName: "image2metahumanAvatarDeclarationGovernedRecords",
      pluralDisplayName: "image2metahumanAvatarDeclarationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarGeneratorDeclaration,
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
  apiName: "image2metahumanAvatarDeclarationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "image2metahumanAvatarDeclarationDomainItems",
      displayName: "image2metahumanAvatarDeclarationDomainItems",
      pluralDisplayName: "image2metahumanAvatarDeclarationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarGeneratorDeclaration,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintManifest,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Register a new blueprint manifest in the ontology, anchoring it to ISIC Rev.5 classification and domain key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  description: "Record a verbatim extraction event from a source repository, capturing revision, file count, and byte size.",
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
  description: "Update the S-form OaC specification for an avatar generator declaration, recomputing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    actorBehavior: reqStr(),
    constraintCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateDeclaration = defineCreateObjectAction({
  objectType: objAvatarGeneratorDeclaration,
  apiName: "validate-declaration",
  displayName: "Validate Declaration",
  description: "Run validation checks on an avatar generator declaration, producing a validation digest for admission control.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationName: reqStr(),
    isicRev5Code: reqStr(),
    domainCategory: reqStr(),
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
  description: "Archive a completed migration record, marking it as immutable and linking it to the carried declaration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceRepo: reqStr(),
    destinationRepo: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
