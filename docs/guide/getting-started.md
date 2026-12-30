# Getting Started

LumeBridge is a **free** Salesforce plugin for **IntelliJ IDEA** and **WebStorm** (`2026.2` and `2026.3`) supporting both **SFDX source format** and classic **Metadata API** projects.

::: info Availability
**LumeBridge 1.0 (Free)** is currently in JetBrains Marketplace review. Once approved, you will be able to install it directly from **Settings → Plugins → Marketplace** by searching for **LumeBridge**.
:::

## Requirements

- **IDE:** **IntelliJ IDEA** or **WebStorm** `2026.2` or newer (tested on `2026.2` and `2026.3`). The optional Apex Language Server requires an IDE edition with JetBrains LSP support.
- **Salesforce CLI (`sf`):** version **`2.136.8` or later** (required for `sf org auth show-access-token`), available on your `PATH` or configured in **Settings → Tools → LumeBridge**. See the [official Salesforce CLI installer](https://developer.salesforce.com/tools/salesforcecli) and [CLI troubleshooting](/guide/faq-troubleshooting#lumebridge-says-sf-cli-was-not-found).
- **Salesforce org:** to connect to an org, select one already authorized in `sf` or click **Add Org** inside LumeBridge to sign in through your browser.

> LumeBridge doesn't run `sf` commands or make network requests when the IDE starts, and never writes its copy of access tokens to disk. See [Safety & Settings](/guide/safety-and-settings) for details.

## 1. Open or Create a Project

### SFDX Source Format (`sfdx-project.json`)
Open any folder containing `sfdx-project.json`. LumeBridge activates automatically.

If a repository contains both `sfdx-project.json` and a `package.xml` manifest (such as `manifest/package.xml`), LumeBridge opens it in **SFDX source format**.

You can also create a new project via **File → New → Project… → LumeBridge (Source Format)**.

### Metadata API Format (`package.xml`)
Open a classic Metadata API project (for example `src/package.xml` without `sfdx-project.json`). LumeBridge displays a banner offering **Enable LumeBridge** — click it to enable deploy, retrieve, compare, and editor features without converting your repository.

You can also create one via **File → New → Project… → LumeBridge (Metadata Format)**.

## 2. Choose or Add an Org

Each project uses only the org you select in LumeBridge. Changing the Salesforce CLI default org never changes that selection.

1. Click the **LumeBridge** widget in the bottom status bar (or open **Tools → LumeBridge → Organizations**).
2. Choose an authorized org from the list, or click **Add Org** to sign in through your browser (`sf org login web`).
3. Click **Refresh Orgs** whenever you add or remove orgs outside the IDE.

Once selected, the status bar displays `LumeBridge: <alias>` (adding `(Production)` or `(type unknown)` and a warning icon for Protected or Production orgs). Hover over the status bar widget to verify the username, org type, protection status, instance URL, and API version.

## 3. Refresh Schema

LumeBridge provides three levels of completion:
- **Offline (out of the box):** Apex/SOQL keywords, annotations, standard Apex classes, local project classes/variables, and LWC `@salesforce/*` / template completion.
- **Refresh Schema:** fetches the org's object catalog and refreshes field metadata for objects already loaded in cache (other objects are described on demand as you type).
- **Load All Objects Now:** describes every object in the org in batches (available in the **Schema** tab of the **LumeBridge** tool window).

To load your org's schema:
1. Open **Tools → LumeBridge → Data & Schema → Refresh Schema** (or click **Refresh Schema** in the **Schema** tab).
2. LumeBridge caches object and field metadata locally per Org ID.

## 4. Run Your First Query

Verify your connection safely with a read-only SOQL query:

1. Open **Tools → LumeBridge → Data & Schema → Open SOQL**.
2. Check the org shown in the query tab and make sure **Data** mode is selected. Use a Developer Edition org or sandbox where you can read `Account` records.
3. Run:
   ```sql
   SELECT Id, Name FROM Account LIMIT 5
   ```
4. Click **Execute**. You should see up to five accounts in the results table (an empty table with no error means the query succeeded with no visible records). This query does not modify any data.

## 5. Optional: Apex Language Server

For deeper semantic diagnostics, hover types, and cross-file references in Apex, you can optionally enable the official Salesforce Apex Language Server:

1. Open **Tools → LumeBridge → Apex → Enable Apex Language Server** (available in IDEs with JetBrains LSP support).
2. LumeBridge downloads the official Salesforce release (`apex-jorje-lsp.jar`), verifies its SHA-256 checksum, stores it in the IDE system directory, and runs it using the **IDE's built-in Java runtime (JBR)** — no separate Java installation is required.
3. Once enabled, the server starts automatically when you open `.cls` or `.trigger` files in that project.
4. Check status or disable the server anytime via the status bar Apex LSP widget or **Settings → Tools → LumeBridge → Project**, or run **Rebuild Apex Index** / **Regenerate Apex SObject Definitions** from **Tools → LumeBridge → Apex**.
