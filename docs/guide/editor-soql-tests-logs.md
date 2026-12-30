# Editor, SOQL, Tests & Logs

## Editor & Navigation

LumeBridge provides native editor support without requiring Java or JavaScript plugins:

- **Syntax Highlighting** for Apex (`.cls`, `.trigger`), Anonymous Apex (`.apex`), SOQL (`.soql` and inline dynamic SOQL in `Database.query` / `getQueryLocator` / `countQuery`), LWC, Aura, Visualforce (`.page`, `.component`), and Salesforce Metadata XML.
- **Composite Bottom Tabs** — switch between `Source` and `Metadata` (`-meta.xml`) or sibling LWC/Aura bundle files at the bottom of the editor.
- **Schema-Aware Completion & Hover** — instant completion for SObjects, fields, relationships, Custom Labels (`Label.*`), standard Apex classes, constructors, LWC `@salesforce/*` imports, `<c-...>` components, and SLDS CSS classes, plus Quick Documentation hover for fields and labels.
- **Navigation & Usages** — `Ctrl+Click` / `Ctrl+B` and **Show Usages** work across Apex classes and `@AuraEnabled` references in LWC and Aura, with **Open in Find Tool Window**.
- **Productivity Helpers** — code folding, Breadcrumbs, Sticky Lines, Live Templates (`sd`, `forsoql`, `testm`, `tryc`), smart `Enter` indentation and string splitting, auto-closing quotes, API version upgrade banner, and **New → Salesforce Component** templates in Project View.

![Apex schema-aware completion and Source/Metadata tabs](/screenshots/01-editor-completion.gif)

## SOQL Query Window

Open the **SOQL** tool window from the bottom bar or **Tools → LumeBridge → Data & Schema → Open SOQL**:

- **Multi-tab queries** with separate editor documents, soft wraps, and per-tab org/API mode (**Data**, **Query All**, or **Tooling**).
- **`SEL*` Expansion** — type `SEL*` to expand all fields of the target SObject.
- **Subquery Drill-Down** — click any `N records` cell from a relationship subquery to inspect child records in the lower table.
- **Export & Actions** — copy rectangular cell ranges (`Ctrl+C` as TSV), export results to **CSV** or **JSON**, and open any record directly in your browser (**Open Record in Browser**).
- **Row Limits & Guards** — configurable automatic row budget, Load More pagination, and optional binary-field / count warnings.

![SOQL query execution and subquery drill-down](/screenshots/02-soql-drilldown.gif)

![SOQL results with subquery table and code coverage](/screenshots/01-soql-results.png)

## Anonymous Apex

Open the **Anonymous Apex** tool window to run ad-hoc Apex scripts against the selected org:

- Multi-tab script workspace with Apex completion and syntax highlighting.
- Executes via SOAP `executeAnonymous` (with safe fallback where needed) and displays the resulting debug log inline immediately.
- Never modifies or creates org TraceFlags implicitly.

![Anonymous Apex execution and debug log](/screenshots/04-anonymous-apex.png)

## Apex Tests & Code Coverage

Run Apex tests from editor gutter icons, Project View context menus, or IntelliJ Run Configurations (**Apex Test**):

- **Native SM Test Runner** with live per-method progress, pass/fail tree, stack trace links, **Rerun Failed Tests**, and optional sequential execution.
- **Lazy Apex Logs** — click **Show Apex Log** on any test result to fetch its debug log on demand.
- **Code Coverage** — run tests with **Coverage** to view line coverage gutters in editors, weighted coverage percentages in Project View (files and folders), and sortable class/trigger totals in the **Coverage** tool window.

## Apex Logs

Open the **Apex Logs** tool window to inspect org debug logs or local `.log` files:

- **TraceFlags** — enable or disable your user TraceFlag with built-in presets or custom debug levels.
- **Log Viewer** — toggle syntax **Highlighting**, filter with **Debug Only**, search inline with match navigation, and open any saved `.log` file via **Open Local Log…**.

![Apex Logs viewer and TraceFlag controls](/screenshots/02-apex-logs.png)
