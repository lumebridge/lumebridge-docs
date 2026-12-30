# Deploy, Retrieve & Delete

Deploy, validate, and `destructiveChanges.xml` operations for the same org run sequentially in the order you submit them across all open IDE projects. Target orgs are captured when an operation is queued, and file contents are read from disk when execution starts. Retrieve, Delete from Org, Anonymous Apex, and TraceFlag operations run independently of this queue.

### Cancellation Behavior
- **While queued in the IDE:** clicking **Cancel** removes the operation from the queue before Salesforce is contacted.
- **CLI Deploy or Validate already submitted:** **Cancel** stops the local `sf` process and shows a **Cancel deploy in org** action (`sf project deploy cancel`). Once Salesforce enters *Finalizing Deploy*, cancellation may no longer be possible — check the final status in Salesforce before retrying.
- **Tooling API deploy:** **Cancel** stops local waiting and cleans up the temporary `MetadataContainer`.
- **Delete (`destructiveChanges.xml` / Delete from Org) or Retrieve:** **Cancel** stops local waiting and terminates the local `sf` process, but does not roll back server-side work. Check your org status before retrying.

## Deploy & Validate

Right-click any metadata file, bundle, folder, or open editor and choose **LumeBridge**:

- **Deploy to Org** — deploys the selected file(s) or folder.
- **Deploy Current File** (`Ctrl+Alt+Shift+D`, default Windows/Linux keymap) — deploys the active editor file to the active project org.
- **Deploy Modified** — deploys Git staged, unstaged, and untracked files relative to `HEAD` (respecting `.gitignore` and `.forceignore`). Renamed files deploy the new path; deleted files are skipped (this command never deletes components from your org).
- **Validate** (`--dry-run`) — runs `sf project deploy start --dry-run` without saving changes to the org. If validation succeeds with tests (`testLevel` other than `NoTestRun`) and returns a job ID, LumeBridge offers **Quick Deploy** (within Salesforce's 10-day window on the same org). Quick Deploy deploys the **validated snapshot** — if you edit files afterward, validate again before deploying.
- **Repeat Last Deploy** — repeats the previous deploy or validation using the **current file contents on disk** and targeting the **original org** from that history entry (even if you switched the active project org).
- **Force Deploy (Ignore Conflicts)** — skips LumeBridge's local conflict check and passes `--ignore-conflicts` to `sf` (for orgs with source tracking). **Protected and Production org confirmations still apply.**

### Conflict Detection
Before overwriting an existing component on Sandbox or Production orgs (including Tooling API deploys and Deploy on Save), LumeBridge checks whether the org version changed since your last deploy or retrieve and warns you before proceeding. On a fresh clone with no prior sync baseline, no conflict warning is shown — use **Compare with Org** first if you are unsure whose changes to keep.

### Fast Single-File Apex Deploy (Tooling API)
By default, deploying a single existing Apex class or trigger on a **Developer, Sandbox, or Scratch** org (with `NoTestRun` and not `--dry-run`) uses the Salesforce Tooling API (`MetadataContainer`). If the companion `-meta.xml` is modified and contains only `apiVersion`/`status`, it stays on the Tooling API path. **Production and Unknown orgs, new components, test runs, or other `-meta.xml` tags always fall back to `sf project deploy start` before submission.** You can toggle this in **Settings → Tools → LumeBridge**.

### Deploy on Save
Enable **Deploy on Save** in **Settings → Tools → LumeBridge** (application-wide setting) to deploy automatically when you explicitly save (`Ctrl+S` / **Save All**, with a 500 ms debounce):
- **IDE autosave (such as switching windows) does not trigger a deployment.**
- Saving deploys all dirty metadata files saved by **Save All** (or the focused editor if no files were dirty; full bundle for LWC).
- **Automatically skipped on Production, Protected, and Unknown orgs** with a once-per-session notification and no modal dialogs.
- Quiet operation summaries appear in the **LumeBridge Operations** log without interrupting your typing.

### `.forceignore` Support
Files matched by `.forceignore` are dimmed in Project View with a `[forceignored]` marker (preserving Git status colors) and are excluded from **all** deploy paths (including Deploy Current File, Deploy on Save, Tooling API, and Deploy Modified), as well as Retrieve and Delete.

## Retrieve & Compare

- **Retrieve from Org** — pulls the latest version of the selected component(s) or folder from the active org. Before overwriting, LumeBridge checks for unsaved editors and locally modified or unversioned Git files and prompts for confirmation (**Cancel** by default).
- **Browse Org Metadata…** — opens an interactive browser to filter org metadata types and members, **Export package.xml…** (writes a new manifest without overwriting existing files), or **Retrieve Selected** directly into your project.
- **Compare with Org** — retrieves the remote version into an isolated temporary directory and opens a read-only IntelliJ diff viewer against your local files. Use this first when you have local edits you want to inspect before retrieving.

## Delete & `destructiveChanges.xml`

- **Delete from Org** — runs `sf project delete source` after confirmation, **deleting both the org component and the local source files** (only **Check only** leaves local files untouched).
- **Delete via `destructiveChanges.xml`** — parses and validates `destructiveChanges*.xml` (**Validate only** is enabled by default; Protected and Production orgs require typing the org name to confirm). **Never deletes local files.** In **Results**, validations are labeled `Check only in <org>` and actual deletions are labeled `Delete in <org>`.
- **Propagate local deletes to org** *(opt-in in Settings)* — when enabled, deleting a tracked metadata file or folder in Project View completes locally first, then prompts once (**Cancel** by default) to also delete it from the active org. Clicking **Cancel** keeps the local deletion and leaves the org untouched. Protected and Production orgs use a single confirmation dialog with **Cancel** as the default.

## Results Tool Window

Open the **LumeBridge** tool window (**Results** tab) to inspect **Deploy**, **Retrieve**, and **Delete** history, jump directly to compile or test errors, trigger **Quick Deploy** for eligible validations, and clear history per sub-tab.

![LumeBridge Deploy Results](/screenshots/03-deploy-results.png)
