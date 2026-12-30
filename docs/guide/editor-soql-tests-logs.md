# Editor, SOQL, Tests & Logs

Keyboard shortcuts shown below use the default Windows/Linux keymap (use the equivalent macOS shortcuts or search by action name in **Find Action**).

## Editor & Navigation

LumeBridge provides native editor support without requiring Java or JavaScript plugins:

| Language / Format | Highlighting | Completion | Navigation & Usages | Diagnostics |
| --- | --- | --- | --- | --- |
| **Apex** (`.cls`, `.trigger`, `.apex`) | Native | Native (offline + org schema) | Native local & LWC/Aura usages | Optional [Apex LSP](/guide/getting-started#_5-optional-apex-language-server) |
| **SOQL** (`.soql` & inline `[SELECT ...]`) | Native (+ dynamic SOQL string literals) | Native (schema-aware; inline `[SELECT ...]` only) | Hover docs | — |
| **LWC** (JS / HTML / CSS) | IDE built-in | Native (`@salesforce/*`, `c-*`, SLDS) | Native (incl. LWC → Apex `@AuraEnabled`, no LSP needed) | — |
| **Aura** (`.cmp`, `.app`, `.evt`, etc.) | Native | Native template completion | Native bundle & Apex controller | — |
| **Visualforce** (`.page`, `.component`) | Native | — | — | — |
| **Metadata XML** (`-meta.xml`, etc.) | Platform XML | Platform XML | Visual preview tabs (Flows, FlexiPages, Profiles, PermSets) | Platform XML |

Key editor capabilities:
- **Dynamic SOQL:** highlighting and hover docs support string literals and `+`-concatenated string literals inside `Database.query` / `getQueryLocator` / `countQuery` (string variables are not evaluated).
- **Composite Bottom Tabs** — switch between `Source` and `Metadata` (`-meta.xml`) or sibling LWC/Aura bundle files at the bottom of the editor.
- **Schema-Aware Completion & Hover** — once schema is loaded (see [Refresh Schema](/guide/getting-started#_3-refresh-schema)), get completion and Quick Documentation hover for Salesforce objects, fields, relationships, Custom Labels (`Label.*`), standard Apex classes, constructors, LWC `@salesforce/*` imports, `<c-...>` components, and SLDS CSS classes.
- **Navigation & Usages** — `Ctrl+Click` / `Ctrl+B` and **Show Usages** work across Apex classes and `@AuraEnabled` references in LWC and Aura (without requiring Apex LSP), with **Open in Find Tool Window**.
- **Productivity Helpers** — code folding, Breadcrumbs, Sticky Lines, Live Templates (`sd` → `System.debug();`, `forsoql`, `testm`, `tryc`), smart `Enter` indentation and string splitting, auto-closing quotes, API version upgrade banner, and **New → Salesforce Component** templates in Project View.

![Apex schema-aware completion and Source/Metadata tabs](/screenshots/01-editor-completion.gif)

## SOQL Query Window

Open the **SOQL** tool window from the bottom bar or **Tools → LumeBridge → Data & Schema → Open SOQL**:

- **Multi-tab queries** with separate editor documents, soft wraps, and per-tab org and API mode:
  - **Data** (`/query`) — standard active records.
  - **Query All** (`/queryAll`) — also includes deleted records in the Recycle Bin and archived `Task`/`Event` records.
  - **Tooling** (`/tooling/query`) — queries Tooling API objects.
- **`SEL*` Expansion** — type `sel` at the start of a query and accept `SEL*` to pick an object from a popup (loading schema on demand if needed) and expand all its fields automatically.
- **Subquery Drill-Down** — click any `N records` cell from a relationship subquery to inspect child records in the lower table. Try this query on an org with Accounts and Contacts:
  ```sql
  SELECT Id, Name, (SELECT Id, LastName FROM Contacts) FROM Account LIMIT 10
  ```
- **Row Limits & Guards** — loads up to `2,000` rows by default (configurable in [Settings](/guide/safety-and-settings#settings-tools-lumebridge)), with **Load More** pagination up to `50,000` rows, binary-field warnings (`VersionData` / `Body`, on by default), and optional unbounded count warnings.
- **Export & Actions** — copy rectangular cell ranges (`Ctrl+C` as tab-separated text), export the main results table to **CSV** or **JSON** (either **Loaded Rows** or **Rerun and Export Up to 50,000 Rows**), and open any row with a valid Salesforce Id directly in your browser (**Open Record in Browser**).

![SOQL query execution and subquery drill-down](/screenshots/02-soql-drilldown.gif)

![SOQL results with subquery table and code coverage](/screenshots/01-soql-results.png)

## Anonymous Apex

Open the **Anonymous Apex** tool window to run ad-hoc Apex scripts. Anonymous Apex runs against the **org selected in the tab** and can modify records — check the tab's org selector before executing.

- Multi-tab script workspace with Apex completion and syntax highlighting.
- Executes via SOAP `executeAnonymous` and displays the resulting debug log inline without modifying org trace flags. If the SOAP endpoint returns HTTP `404`/`405`/`501` before execution, LumeBridge falls back to Tooling REST; network errors and timeouts are never retried automatically.

![Anonymous Apex execution and debug log](/screenshots/04-anonymous-apex.png)

## Apex Tests & Code Coverage

Run Apex tests from editor gutter icons, Project View context menus, or IntelliJ Run Configurations (**Apex Test**):

- **Native IntelliJ test runner** with live per-method progress, pass/fail tree, stack trace links, **Rerun Failed Tests**, and optional sequential execution.
- **View Test Logs on Demand** — click **Show Apex Log** on a test result to fetch its debug log when a log is available (requires an active trace flag; see [FAQ](/guide/faq-troubleshooting#why-is-there-no-log-for-a-completed-test)).
- **Code Coverage** — run tests with **Coverage** to view line coverage gutters in editors, line-weighted folder coverage percentages in Project View (calculated across files touched by the latest coverage run), and sortable class/trigger totals in the **Coverage** tool window.

## Apex Logs

Open the **Apex Logs** tool window to inspect org debug logs or saved local `.log` files:

- **Trace Flags** — enable, extend, or disable a `TraceFlag` for your current user with built-in presets or custom debug levels. Optional **Auto-enable TraceFlag** (off by default) refreshes a 30-minute trace flag for the current user on Developer, Sandbox, or Scratch orgs (never on Production or Unknown orgs).
- **Log Viewer** — toggle syntax **Highlighting**, filter with **Debug Only**, search inline with match navigation, or choose **Open Local Log…** to view any saved `.log` file without connecting to an org.

![Apex Logs viewer and TraceFlag controls](/screenshots/02-apex-logs.png)
