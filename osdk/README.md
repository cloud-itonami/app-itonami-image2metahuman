<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-image2metahuman — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-image2metahuman-v1`
- **Display Name**: Image2MetaHuman Avatar Declaration Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `image2metahumanAvatarDeclarationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `image2metahumanAvatarDeclarationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AvatarGeneratorDeclaration` (PK: `entityId`) — A formal claim describing an autonomous actor that takes a photograph and produces a MetaHuman DNA calibration with FACS facial animation, LOD0–LOD3 meshes, and multi-layer skin SS
- `BlueprintManifest` (PK: `entityId`) — Top-level blueprint.edn manifest that anchors the declaration within the itonami-lib schema and links to ISIC classification.
- `ExtractionProvenance` (PK: `entityId`) — Record of verbatim extraction from a source repository, capturing source revision, file count, and byte size.
- `KotodamaSpecification` (PK: `entityId`) — S-form OaC specification describing the autonomous actor behavior, constraints, and governance rules for the avatar generation pipeline.
- `MigrationRecord` (PK: `entityId`) — Record of a repository migration event, tracking source, destination, and integrity verification.
- `ClojureScriptScaffold` (PK: `entityId`) — Reagent + re-frame ClojureScript application scaffold entry point, tracking build tooling and rendered output state.
