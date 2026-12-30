# Getting Started

LumeBridge runs in **IntelliJ IDEA** and **WebStorm** (`2026.2` and `2026.3`) and supports both **SFDX source format** and **Metadata API** projects.

## Requirements

- **IntelliJ IDEA** or **WebStorm** `2026.2` or newer.
- **Salesforce CLI (`sf` v2)** installed and available on your `PATH` (or configured in **Settings → Tools → LumeBridge**).
- At least one authorized Salesforce org in `sf` (or you can sign in from inside LumeBridge).

> LumeBridge never runs `sf` or network calls automatically on IDE startup, and never writes access tokens to disk.

## 1. Open or Create a Salesforce Project

### SFDX Source Format (`sfdx-project.json`)
Open any folder containing `sfdx-project.json`. LumeBridge activates automatically.

You can also create a new project via **File → New → Project… → LumeBridge (Source Format)**.

### Metadata API Format (`package.xml`)
Open a classic Metadata API project (for example `src/package.xml`). LumeBridge displays a banner offering **Enable LumeBridge** — click it to enable full deploy, retrieve, compare, and editor features without converting your repository.

You can also create one via **File → New → Project… → LumeBridge (Metadata Format)**.

## 2. Select or Add an Org

LumeBridge never silently assumes an org from global CLI defaults.

1. Click the **LumeBridge** widget in the bottom status bar (or open **Tools → LumeBridge → Organizations**).
2. Choose an authorized org from the list, or click **Add Org** to sign in through your browser (`sf org login web`).
3. Click **Refresh Orgs** whenever you add or remove orgs outside the IDE.

Once selected, the status bar displays the org alias, environment badge (Developer, Sandbox, Scratch, or Production), and API version.

## 3. Refresh Schema for Autocomplete

To enable schema-aware completion in Apex, SOQL, and LWC:

1. Open **Tools → LumeBridge → Data & Schema → Refresh Schema** (or click the **Refresh Schema** icon in the toolbar / **Schema** tab).
2. LumeBridge caches SObject and field metadata locally per Org ID.
3. You can also load individual objects on demand or use **Load All Objects Now** inside the **Schema** tab of the **LumeBridge** tool window.

## 4. Optional: Enable Apex Language Server

LumeBridge provides instant offline completion, syntax highlighting, folding, Breadcrumbs, Sticky Lines, and local Apex navigation out of the box.

For deeper semantic diagnostics, hover types, and cross-file references, you can optionally enable the official Salesforce Apex Language Server:

1. Open **Tools → LumeBridge → Apex → Enable Apex Language Server** (available in IDEs that support LSP).
2. LumeBridge downloads and verifies the server JAR into the IDE system directory and starts indexing in the background.
3. Check the Apex Language Server status widget in the status bar, or use **Rebuild Apex Index** / **Regenerate Apex SObject Definitions** from the **Apex** menu whenever needed.
