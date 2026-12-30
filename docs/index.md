---
layout: home
title: LumeBridge — Salesforce plugin for IntelliJ IDEA and WebStorm
titleTemplate: false

hero:
  name: LumeBridge
  text: A Salesforce plugin for IntelliJ IDEA and WebStorm
  tagline: Write Apex, run SOQL queries, and compare or deploy changes to your org — supporting both SFDX source format and classic Metadata API projects without conversion. Free plugin, currently in JetBrains Marketplace review.
  image:
    src: /logo.svg
    alt: LumeBridge
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: See SOQL in Action
      link: /guide/editor-soql-tests-logs#soql-query-window

features:
  - title: Deploy, Validate & Compare
    details: Compare components with your org, validate changes, run fast single-file Apex deploys, and use Deploy on Save or conflict checks.
    link: /guide/deploy-retrieve-delete
  - title: Native Editor & Completion
    details: Schema-aware completion for Apex, SOQL, and LWC; Source/Metadata tabs; LWC-to-Apex navigation; and optional Apex Language Server diagnostics.
    link: /guide/editor-soql-tests-logs#editor-navigation
  - title: Multi-Tab SOQL & Schema Browser
    details: Run Data, Query All, and Tooling queries with SEL* expansion, inline subquery drill-down tables, CSV/JSON export, and copy as TSV.
    link: /guide/editor-soql-tests-logs#soql-query-window
  - title: Apex Tests, Coverage & Logs
    details: Native IntelliJ test runner with Rerun Failed Tests, editor and folder code coverage, Anonymous Apex, and an Apex Logs viewer.
    link: /guide/editor-soql-tests-logs#apex-tests-code-coverage
  - title: Source & Metadata API Projects
    details: Open existing sfdx-project.json or classic package.xml projects without converting your repository, or create new ones with built-in wizards.
    link: /guide/getting-started#_1-open-or-create-a-project
  - title: Built for Org Safety
    details: Explicit per-project org selection, confirmations for Production and Protected sandboxes, memory-only access tokens, and zero CLI calls on IDE startup.
    link: /guide/safety-and-settings#org-safety-guarantees
---
