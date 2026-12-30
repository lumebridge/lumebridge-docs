# Deploy, Retrieve & Delete

All org-modifying operations in LumeBridge run in the background, are cancellable, and are serialized per org in a **FIFO deploy queue**.

## Deploy & Validate

Right-click any metadata file, bundle, folder, or open editor and choose **LumeBridge**:

- **Deploy to Org** — deploys the selected file(s) or folder.
- **Deploy Current File** (`Ctrl+Alt+Shift+D`) — deploys the active editor file.
- **Deploy Modified** — deploys files modified since `HEAD` in a Git repository.
- **Validate** (`--dry-run`) — validates without saving changes to the org. If validation succeeds and is eligible, LumeBridge offers **Quick Deploy** directly from the notification, **Results** tab, or menu.
- **Repeat Last Deploy** — repeats the previous deploy or validation request.
- **Force Deploy (Ignore Conflicts)** — explicitly passes `--ignore-conflicts` and skips the local conflict check when you intentionally want to overwrite newer org changes.

### Fast Single-File Apex Deploy (Tooling API)
By default, deploying a single Apex class or trigger uses the Salesforce **Tooling API** (`MetadataContainer`), which is significantly faster than a full Metadata API deploy. If a pre-submit condition requires CLI deployment, LumeBridge falls back safely to `sf project deploy start`. You can toggle this in **Settings → Tools → LumeBridge**.

### Conflict Detection
Before overwriting an existing component, LumeBridge checks whether the org version changed since your last deploy or retrieve and warns you before proceeding.

### Deploy on Save
Enable **Deploy on Save** in **Settings → Tools → LumeBridge** to automatically deploy the current file when you save (`Ctrl+S`). Quiet operation summaries appear in the **LumeBridge Operations** log without interrupting your typing.

## Retrieve & Compare

- **Retrieve from Org** — pulls the latest version of the selected component(s) or folder from the active org.
- **Browse Org Metadata…** — opens an interactive metadata browser to explore metadata types and members in the org, filter by name, export a `package.xml`, or retrieve selected components directly into your project.
- **Compare with Org** — retrieves the remote version into an isolated temporary directory and opens a read-only IntelliJ diff viewer against your local files.

## Delete & `destructiveChanges.xml`

- **Delete from Org** — deletes the selected component(s) from the org after confirmation.
- **Delete via destructiveChanges.xml** — parses and validates `destructiveChanges*.xml` (with **Validate only** enabled by default and strict confirmation for Protected/Production orgs). Never deletes local files.
- **Propagate local deletes to org** *(opt-in in Settings)* — when enabled, deleting a tracked metadata file in Project View prompts you once with a confirmation dialog (`No` by default) to also delete it from the active org.

## `.forceignore` & Results Tool Window

- Files matched by `.forceignore` are dimmed in Project View with a `[forceignored]` marker while preserving Git status colors.
- Open the **LumeBridge** tool window (**Results** tab) to inspect **Deploy**, **Retrieve**, and **Delete** history, jump directly to compile or test errors, and clear history per sub-tab.

![LumeBridge Deploy Results](/screenshots/03-deploy-results.png)
