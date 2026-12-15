export const REPO_FULL_NAME = "cloud-itonami/app-itonami-image2metahuman" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-image2metahuman-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.image2metahumanavatardeclaration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiImage2metahuman" as const;
export const ONTOLOGY_DISPLAY_NAME = "Image2MetaHuman Avatar Declaration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the declarative specification of a photo-to-MetaHuman avatar generator, its extraction provenance, and the scaffold artifacts that describe rather than implement the pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ExtractionProvenance": "entityId",
  "KotodamaSpecification": "entityId",
  "ClojureScriptScaffold": "entityId",
  "BlueprintManifest": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-declaration": {
    "objectType": "AvatarGeneratorDeclaration",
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
  "register-blueprint": {
    "objectType": "BlueprintManifest",
    "primaryKey": "entityId"
  },
  "archive-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
