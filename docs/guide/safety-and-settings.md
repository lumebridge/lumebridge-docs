# Safety & Settings

LumeBridge is designed to protect your Salesforce orgs and credentials by default.

## Org Safety Guarantees

- **Explicit Org Selection** — LumeBridge never silently runs operations against a default CLI org until you explicitly select an org for the project.
- **Org Identity Checks** — before every org-modifying operation, LumeBridge verifies that the selected alias still points to the expected username and Org ID.
- **Production & Protected Org Guard** — Production orgs and unknown org types are treated as **Protected** by default. Destructive or write operations (Deploy, Delete, Anonymous Apex, `destructiveChanges.xml`) require explicit confirmation with **Cancel** as the default button.
- **Memory-Only Access Tokens** — tokens are fetched via `sf org auth show-access-token` and kept strictly in memory. LumeBridge never writes tokens or session URLs to disk, logs, settings, or diagnostics reports.
- **No Permission Changes** — LumeBridge never modifies user profiles, permission sets, or sharing rules to make features work.

## Settings (`Tools → LumeBridge`)

### Application Settings (**Settings → Tools → LumeBridge**)
- **Salesforce CLI (`sf`) path** — auto-detected from `PATH` or set to a custom executable path, with a **Test** button to verify CLI version.
- **Timeouts & Limits** — configure CLI timeouts, SOQL row limit, and safety warnings.
- **Deploy Options** — toggle **Fast single-file Apex deploy (Tooling API)**, **Deploy on Save** (current file), and opt-in **Propagate local deletes to org**.
- **Main Toolbar** — optionally show or hide the compact LumeBridge action group in the IDE main toolbar (**Tools → LumeBridge → Show LumeBridge Toolbar**).

### Project Settings (**Settings → Tools → LumeBridge → Project**)
- **Active Org** — view or change the org bound to the current project.
- **Metadata API Mode** — enable or review Metadata API support for `package.xml` projects.
- **Protected Orgs** — mark any additional sandbox or shared org as Protected so it always requires confirmation before writes.

## Diagnostics

If you encounter an issue, run **Tools → LumeBridge → Collect LumeBridge Diagnostics**.

This generates a **sanitized** diagnostic summary (IDE version, plugin version, CLI version, OS, and masked operation logs) with no usernames, Org IDs, access tokens, or session URLs — safe to review and attach to a bug report.
