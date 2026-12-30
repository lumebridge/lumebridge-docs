# Safety & Settings

LumeBridge is designed to protect your Salesforce orgs and credentials by default.

## Org Safety Guarantees

- **Explicit Org Selection** — each project uses only the org you select in LumeBridge. Changing the Salesforce CLI default org never changes that selection.
- **Org Identity Checks** — before every org-modifying operation, LumeBridge verifies that the selected alias still points to the expected username and Org ID.
- **Production & Protected Org Guard** — **Production** orgs and **Unknown** org types are treated as **Protected** by default (**Developer**, **Sandbox**, and **Scratch** orgs are unprotected by default). Write and destructive operations (Deploy, Force Deploy, Delete, Anonymous Apex, `destructiveChanges.xml`) require explicit confirmation with **Cancel** as the default button, and [Deploy on Save](/guide/deploy-retrieve-delete#deploy-on-save) is automatically disabled on Protected orgs.
- **Memory-Only Access Tokens** — LumeBridge fetches tokens via `sf org auth show-access-token` and keeps its copy strictly in memory (refreshed on `401`/re-login, cleared on IDE exit). LumeBridge never writes tokens or session URLs to disk, logs, settings, or diagnostics reports. The Salesforce CLI manages its own local authorization files separately.
- **No Permission Changes** — LumeBridge never grants itself extra permissions or modifies profiles, permission sets, or sharing rules to make a feature work.

### Project Org vs Tool-Window Tabs

**Deploy**, **Retrieve**, **Delete**, and **Apex Tests** always use the **project org** shown in the bottom status bar. **SOQL** and **Anonymous Apex** tabs (and the **Apex Logs** panel) follow the project org by default, or can be pinned to a different org using their own org selector.

For example, if your project is set to Sandbox A, a SOQL tab is pinned to Org B, and you switch the project org to Sandbox C:
- **Deploy Current File** targets **Sandbox C**.
- That existing **SOQL tab** (queries, completion, and **Open Record in Browser**) stays on **Org B**.
- Any **Anonymous Apex** tab or **Apex Logs** panel following the project org switches to **Sandbox C** (while pinned tabs stay on their selected org).

## Settings (`Tools → LumeBridge`)

### Application Settings (**Settings → Tools → LumeBridge**)
- **Salesforce CLI (`sf`) path** — auto-detected from `PATH` or set to a custom executable path, with a **Test** button that verifies both CLI version and `sf org auth show-access-token` support.
- **Timeouts & Limits** — configure CLI timeouts (note: a timeout terminates the local `sf` process only; server-side Salesforce jobs continue), SOQL row limit (default `2,000`), and safety warnings.
- **Deploy Options** — toggle **Fast single-file Apex deploy (Tooling API)**, **Deploy on Save**, and opt-in **Propagate local deletes to org**.
- **Main Toolbar** — show or hide the compact LumeBridge action group in the IDE main toolbar (**Tools → LumeBridge → Show LumeBridge Toolbar**).

### Organizations (**Settings → Tools → LumeBridge → Organizations**)
- **Protected Orgs & Conflict Checks** *(application-wide, keyed by Org ID)* — review all discovered orgs and toggle **Protected** or **Conflict Check** for any org, including marking shared sandboxes as Protected or adjusting defaults.

### Project Settings (**Settings → Tools → LumeBridge → Project**)
- **Active Org & API Version** — view or change the org and effective API version bound to the current project.
- **Metadata API Mode** — review or manage Metadata API support for `package.xml` projects.
- **Apex Language Server** — enable or disable the optional Apex Language Server for this project.

## Local Storage & Network

| Data / Activity | Where it lives / how it behaves |
| --- | --- |
| **Schema cache** | Stored per Org ID in the IDE system directory (`lumebridge/schema/<orgId>.json`, 7-day default TTL). Updated via **Refresh Schema** or when deploying `CustomObject`/`CustomField`. Two users in the same org share the cache until refreshed. |
| **Org list & CLI capabilities** | Cached in IDE application settings (`lumebridge.xml`) with no access tokens. |
| **Tabs, queries & history** | SOQL query text, Anonymous Apex scripts, and Deploy history persist in `.idea/workspace.xml`. **SOQL result rows, Anonymous Apex output, Apex Logs, and Retrieve/Delete history are kept in memory only** and cleared on IDE exit. |
| **Compare with Org** | Uses an isolated temporary directory deleted automatically when the diff window closes. |
| **Network & telemetry** | **No telemetry.** LumeBridge connects only to your Salesforce org `instanceUrl` (and once to GitHub Releases with SHA-256 verification if you opt in to Apex Language Server). |

## Diagnostics

If you encounter an issue, run **Tools → LumeBridge → Collect LumeBridge Diagnostics**.

This opens a sanitized text summary (IDE version, plugin version, CLI version, OS, org type, API version, and the last 50 masked LumeBridge operations; username is excluded by default and `idea.log` is not included).

> **GitHub Issues are public.** Always review the diagnostic summary before sharing and remove any internal project names, usernames, org IDs, or confidential data. To report a security issue privately, email [support@lumebridge.dev](mailto:support@lumebridge.dev).
