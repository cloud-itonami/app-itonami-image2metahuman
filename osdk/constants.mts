export const REPO_FULL_NAME = "cloud-itonami/app-itonami-image2metahuman" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-image2metahuman-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.image2metahumanavatardeclaration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiImage2metahuman" as const;
export const ONTOLOGY_DISPLAY_NAME = "Image2MetaHuman Avatar Declaration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for declaring, extracting, and migrating photo-to-MetaHuman avatar generator specifications without executing the generator itself." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "image2metahumanAvatarDeclarationToRepositoryAnchor",
    "fromObject": "AvatarGeneratorDeclaration",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "image2metahumanAvatarDeclarationToCanonicalParent",
    "fromObject": "AvatarGeneratorDeclaration",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/image2metahuman-avatar-declaration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AvatarGeneratorDeclaration": "entityId",
  "BlueprintManifest": "entityId",
  "ExtractionProvenance": "entityId",
  "KotodamaSpecification": "entityId",
  "MigrationRecord": "entityId",
  "ClojureScriptScaffold": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-blueprint": {
    "objectType": "BlueprintManifest",
    "primaryKey": "entityId"
  },
  "record-extraction": {
    "objectType": "ExtractionProvenance",
    "primaryKey": "entityId"
  },
  "update-kotodama-spec": {
    "objectType": "KotodamaSpecification",
    "primaryKey": "entityId"
  },
  "validate-declaration": {
    "objectType": "AvatarGeneratorDeclaration",
    "primaryKey": "entityId"
  },
  "archive-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
