# FAQ & Troubleshooting

## General

### Which JetBrains IDEs are supported?
LumeBridge supports **IntelliJ IDEA** (Community & Ultimate) and **WebStorm**, version **2026.2** and **2026.3**.

### Does LumeBridge work with classic Metadata API (`package.xml`) projects?
Yes. When you open a project with `package.xml` (for example `src/package.xml`), click **Enable LumeBridge** in the editor banner or project settings. Your repository stays in Metadata API format.

### Does LumeBridge run `sf` commands in the background on startup?
No. LumeBridge caches your org list and CLI capabilities and only runs `sf` when you trigger an action (such as Refresh Orgs, Deploy, Retrieve, or Add Org).

---

## Salesforce CLI & Authentication

### LumeBridge says `sf` CLI was not found
1. Verify that Salesforce CLI v2 is installed by running `sf --version` in your terminal.
2. If `sf` is installed in a non-standard location (such as via `nvm` or a custom Node path), set the full path to `sf` (or `sf.cmd` on Windows) in **Settings → Tools → LumeBridge** and click **Test**.

### My org session expired or returns `401 Unauthorized`
Open **Tools → LumeBridge → Organizations → Re-authenticate** (or run `sf org login web` in your terminal), then click **Refresh Orgs**.

### Why does LumeBridge ask for confirmation on my sandbox?
By default, Production orgs and orgs whose type has not been verified yet are treated as **Protected**. Once the org type is detected (or if you adjust protection in **Settings → Tools → LumeBridge → Project**), Developer and Sandbox orgs won't trigger Production-level warnings unless you explicitly mark them as Protected.

---

## Apex Language Server & Completion

### Completion is missing a custom object or field I just created
Run **Tools → LumeBridge → Data & Schema → Refresh Schema** (or refresh that object in the **Schema** tab). If you use the Apex Language Server, also run **Regenerate Apex SObject Definitions** from **Tools → LumeBridge → Apex**.

### Apex Language Server seems stuck or out of sync
Open **Tools → LumeBridge → Apex → Rebuild Apex Index** (or click the Apex Language Server widget in the status bar). This cleanly stops the server, clears its local index database, and restarts indexing.

---

## Need More Help?

- **Bug reports & feature requests:** [GitHub Issues](https://github.com/lumebridge/lumebridge-docs/issues)
  - Please attach the output of **Tools → LumeBridge → Collect LumeBridge Diagnostics** and never paste access tokens, session URLs, or confidential org data.
- **Direct support:** [support@lumebridge.dev](mailto:support@lumebridge.dev)
