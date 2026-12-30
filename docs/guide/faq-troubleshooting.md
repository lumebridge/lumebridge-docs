# FAQ & Troubleshooting

## General

### Where can I install LumeBridge, and is it free?
**LumeBridge 1.0** is **free** and is currently in JetBrains Marketplace review. Once approved, install it from **Settings → Plugins → Marketplace** (search for **LumeBridge**). See [Getting Started](/guide/getting-started).

### Which JetBrains IDEs are supported?
LumeBridge supports **IntelliJ IDEA** and **WebStorm**, versions **2026.2** and **2026.3** (`2026.2` or newer). See [Requirements](/guide/getting-started#requirements) for details, including LSP support.

### Does LumeBridge work with classic Metadata API (`package.xml`) projects?
Yes. Open a project with `package.xml` (for example `src/package.xml`) and click **Enable LumeBridge** in the editor banner — your repository stays in Metadata API format. If a repository contains both `sfdx-project.json` and `package.xml`, LumeBridge opens it in SFDX source format.

### Does LumeBridge run `sf` commands in the background on startup?
No. LumeBridge doesn't run Salesforce CLI commands or make network requests when the IDE starts. It caches your org list and CLI capabilities and runs `sf` only when you trigger an action. *(Note: if you explicitly enable **Auto-enable TraceFlag** in Apex Logs, LumeBridge refreshes your user trace flag on Developer/Sandbox/Scratch orgs when opening the project; if you enable **Apex Language Server**, the local server starts when opening `.cls`/`.trigger` files.)*

---

## Orgs, Deploy & Retrieve

### Which org will an action use?
**Deploy**, **Retrieve**, **Delete**, and **Apex Tests** always use the project org shown in the bottom status bar. **SOQL**, **Anonymous Apex**, and **Apex Logs** follow the project org by default, or use the org pinned in their own selector. See [Project Org vs Tool-Window Tabs](/guide/safety-and-settings#project-org-vs-tool-window-tabs).

### Does switching windows trigger Deploy on Save?
No. **Deploy on Save** only runs when you explicitly press Save (`Ctrl+S` / **Save All**). IDE autosave never triggers a deployment, and Deploy on Save is automatically skipped on Production, Protected, and Unknown orgs. See [Deploy on Save](/guide/deploy-retrieve-delete#deploy-on-save).

### Why is Quick Deploy unavailable after validation?
Quick Deploy requires a successful **Validate** (`--dry-run`) that ran tests (`testLevel` other than `NoTestRun`) and returned a Salesforce job ID, within Salesforce's 10-day window on the same org. See [Deploy & Validate](/guide/deploy-retrieve-delete#deploy-validate).

### Did my deployment finish after I clicked Cancel or timed out?
If you cancelled while the deploy was still queued in the IDE, Salesforce was never contacted. If Salesforce had already accepted the deploy (or the CLI timed out locally), the server-side job may still be running or finalizing — use **Cancel deploy in org** when offered and check Deployment Status in Salesforce before retrying. See [Cancellation Behavior](/guide/deploy-retrieve-delete#cancellation-behavior).

### Will Retrieve overwrite my local changes?
Before overwriting, **Retrieve from Org** checks for unsaved editors and locally modified or unversioned Git files and asks for confirmation (**Cancel** by default). To inspect differences without modifying project files, use **Compare with Org** first.

### Why does LumeBridge ask for confirmation on my sandbox?
Production orgs and orgs whose type has not been verified yet are treated as **Protected** by default. You can review org types and adjust the **Protected** checkbox for any org in **Settings → Tools → LumeBridge → Organizations**.

---

## Salesforce CLI & Authentication

### LumeBridge says `sf` CLI was not found or needs an update
1. Verify that Salesforce CLI **`2.136.8` or later** is installed by running `sf --version` in your terminal.
2. If `sf` is installed in a non-standard location (such as via `nvm` or a custom Node path), set the full path to `sf` (or `sf.cmd` on Windows) in **Settings → Tools → LumeBridge** and click **Test** (which checks both CLI version and `sf org auth show-access-token` support).

### My org session expired or returns `401 Unauthorized`
Open **Tools → LumeBridge → Organizations → Re-authenticate** (or run `sf org login web` in your terminal — pass `--instance-url https://test.salesforce.com` or your My Domain URL for sandboxes), then click **Refresh Orgs** and verify the selected org.

---

## Apex Language Server, Completion & Logs

### Completion is missing a custom object or field I just created
First check that the right org is selected and that your Salesforce user has access to the object/field. Then run **Tools → LumeBridge → Data & Schema → Refresh Schema** (or refresh that object in the **Schema** tab). If you have enabled the Apex Language Server, also run **Regenerate Apex SObject Definitions** from **Tools → LumeBridge → Apex**.

### Apex Language Server seems stuck or out of sync
Open **Tools → LumeBridge → Apex → Rebuild Apex Index** (or click the Apex Language Server widget in the status bar). This stops the server, clears its local index database, and restarts indexing.

### Why is there no log for a completed test?
Salesforce only generates debug logs for Apex tests when an active `TraceFlag` exists for your user at the time of the test run (and within org debug log limits). Enable a trace flag in the **Apex Logs** tool window before running tests.

---

## Need More Help?

- **Bug reports & feature requests (public):** [GitHub Issues](https://github.com/lumebridge/lumebridge-docs/issues)
  - Review the output of **Tools → LumeBridge → Collect LumeBridge Diagnostics** before attaching and remove any usernames, Org IDs, access tokens, session URLs, or confidential project data.
- **Direct support & private security reports:** [support@lumebridge.dev](mailto:support@lumebridge.dev)
