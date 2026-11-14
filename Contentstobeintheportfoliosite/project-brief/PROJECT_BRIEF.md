# Work Portfolio Brief — Evidence-Based Project Summary

Prepared from the developer's actual Claude Code sessions (Oct 22 – Nov 10, 2026).
Everything below is traceable to something that was discussed, pasted or changed in those sessions. Where completion was **not confirmed in the conversation**, it is labelled that way. Nothing has been invented.

---

## 0. What was analysed (and what was not)

| # | Session | Messages | Read |
|---|---|---|---|
| 1 | Customer group task source (Age/Gender popup) | 379 | All 379 messages paged through (long SQL dumps skimmed, not line-by-line) |
| 2 | SKU Invoice Details Report changes | 366 | Most recent ~200 read directly; the two "side chat" sessions that branched from it (187 and 124 messages) read for their latest ~60 messages each |
| 3 | Side chat (SKU report – Brand filter, revert/redo) | 187 | Latest 60 messages |
| 4 | Side chat (SKU report – Brand filter, new table) | 124 | Latest 60 messages |
| 5 | Omni TAP reconciliation Sheet 3 | 246 | All 246 (SP text skimmed) |
| 6 | Prepaid Sales Report employee name export | 23 | All |
| 7 | Customer age category table | 8 | All (ended at a usage-limit message) |

**Not covered:** conversations outside Claude Code (claude.ai chat, other tools), and the oldest part of the SKU session and its two side chats. If you worked on other tasks elsewhere, they are not in this brief.

### Honest scope notes (read before using this in interviews)
- **Tech environment evidenced:** Angular (TypeScript) web POS, ASP.NET Web API (C#, ADO.NET), SQL Server (T-SQL / stored procedures). A retail POS + omnichannel (OMNI) platform with TAP payment-gateway reconciliation.
- **"API integration":** the sessions show work on the company's **own internal REST endpoints** (Angular → Web API → BLL → DAL → stored procedure) and on **reconciling data coming from the TAP payment gateway**. There is **no evidence** in these sessions of building a third-party API client (auth, webhooks, SDK). Do not claim that.
- **"API testing":** evidenced as **inspecting browser Network-tab requests/responses and request payloads** to locate where a value was lost (e.g. `customerAgeGroup: null` in the payload). There is no evidence of Postman collections, automated API tests or test frameworks.
- **AI assistance:** much of the code in these sessions was drafted with Claude and then applied, tested and debugged by you. Be ready to explain every change in your own words — interviewers will ask.
- **Company confidentiality:** the source, SQL and data belong to your employer. Get permission, and redact store names, customer data, invoice numbers and any credentials before showing anything.

---

## 1. Project list at a glance

| # | Project title | Layers | Status (per conversation) |
|---|---|---|---|
| P1 | Customer Age-Group & Gender Capture at POS Checkout | DB + API + Angular | **Built and tested end-to-end by you**; handed to TL for testing; UI redesigned afterwards. Store-level on/off flag: **not confirmed working** |
| P2 | OMNI–TAP Payment Reconciliation Report (Excel export, dynamic Sheet 3, SP fix) | SQL SP + Angular | **Sheet 3 confirmed OK by you**; other changes implemented, **export not confirmed** |
| P3 | SKU Invoice Details Report — Invoice Price/Discount, Date-Limit Bug Fix | SQL + API + Angular | **Confirmed done by you** ("ALL DONE"); merge to second source requested, **merge not confirmed** |
| P4 | Brand-Wise Store Filtering for Reports | SQL table + API + Angular | **Implemented and partly verified; final state uncertain** (approach was reverted and redone) |
| P5 | Tap Prepaid Sales Report — Missing Employee Name in Excel Export | Angular | **Root cause fixed and confirmed by you** ("IT CAME NOW"); column reorder: **not confirmed** |

---

## 2. Project details

### P1 — Customer Age-Group & Gender Capture at POS Checkout

**Objective.** When a cashier clicks *Make Payment*, show a popup that captures the customer's age group and gender, then save the invoice with that data for retail analytics.

**Business problem.** The business wanted customer demographics (four age bands + gender) attached to each sale. Previously nothing at checkout captured it.

**Your responsibilities (evidenced).**
- Designed the `CustomerAgeCategory` lookup table (name, min/max age, display text, active flag) and renamed its key column to `id`.
- Chose, with your TL, to **reuse the existing invoice controller/BLL/DAL** instead of building new layers ("TL is right: the existing controller, BLL and DAL can carry this").
- Wired the value through the whole invoice save path and debugged why it arrived as `null`.
- Redesigned the UI twice on request: dropdown → card grid; then gender above age group, age group as a vertical list, Female preselected.
- Wrote the status message to your TL and asked for the full change list for merging to the other source.

**Technical implementation.**
- **Web (Angular):** popup block in `payment.component.html/.ts`; new state (`showAgePopup`, `selectedAgeGroup`, `selectedGender`, `ageCategories`), `openAgePopup()`, `selectAgeGroup()`, `selectGender()`, `confirmAgeAndPay()`; mandatory validation (no Confirm & Save without both); × closes without paying. `m-invoice-header.ts` gained `customerAgeGroup` and `gender`.
- **API (C#):** `InvoiceHeader.cs` got two `[DataMember]` properties; `InvoiceController.cs` maps them (same pattern as `IsSoftCopy`); `InvoiceDAL.cs` passes `@CustomerAgeGroup` and `@Gender` (`?? DBNull.Value`) to the stored procedure.
- **Database (SQL Server):** cloned the invoice-insert stored procedure to a new dated version with two new parameters; after `SCOPE_IDENTITY()` it inserts into `InvoiceCustomerDetails` **inside the existing transaction**, so duplicate/failed invoices leave no orphan row. Provided a `CREATE TABLE` script for `InvoiceCustomerDetails`; produced a cleaned, re-runnable copy of the procedure script.
- **Debugging story (good interview material):** payload showed `customerAgeGroup: null` → proved the value was lost in Angular, not the API → the dropdown depended on `ngModel` → rewrote the selection to explicit handlers, after which the data reached the table.

**Technologies.** Angular, TypeScript, HTML/CSS, ASP.NET Web API (C#), ADO.NET, SQL Server (stored procedures, transactions, XML parameters), browser DevTools.

**Outcome (only what the conversation supports).**
- You confirmed "NOW EVERYTHING IS OKAY" after testing, and you asked Claude to draft a message telling your TL it was complete and ready to test.
- Data lands in `InvoiceCustomerDetails` (invoice, customer, age group, gender) — confirmed when the "no record inserted" problem was resolved.
- **Documented limits:** corporate invoices, the `pos-new` screen, Tabby/Tamara flows and offline saves do **not** capture the values.
- **Unconfirmed:** a store-level switch (`StoreMaster.EnableCustomerAgeGroup`) was added in SQL and partly in code, but the last message in that session found the API still used an old property name, so the flag never reached the web app. Whether you fixed it is not in the transcript. The final UI layout (gender first, vertical age list) was applied but you did not confirm viewing it.

---

### P2 — OMNI–TAP Payment Reconciliation Report

**Objective.** Improve the Excel reconciliation report that compares TAP payment-gateway payout data with the system's OMNI records, and make the on-screen grid and export behave correctly.

**Business problem.** Finance needed to see which payments were missing on either side, per store, in a layout they could read. The export had blank Invoice No / Invoice ID columns, unclear grouping, and the grid was showing results before the user clicked Get.

**Your responsibilities (evidenced).**
- Specified **Sheet 3** precisely: columns *Date, Store Name, Amount Mismatch, Order No, Payment ID*, generated **only for the selected checkbox** — *TAP Based* = records missing in TAP but present in System; *System Based* = missing in System but present in TAP; Sheets 1 and 2 must not change.
- Directed the Sheet 2 layout: one continuous table, TAP / System group headers, remove specific columns (Payment Date, Transaction ID, Payment Order, Payment Mode, RMA No, Online Order ID), borders, merged/centred header cells.
- Ran SQL checks and pasted the stored procedure (`tap_payout_reconciliation_report0910`) and sample exports for analysis.
- Reported behaviour bugs (grid showing before Get, page scrolling instead of data) and verified results against your reference files.

**Technical implementation.**
- **Matching logic:** TAP `charge_id` = System Payment ID is the match key; the analysis of an exported workbook found 7,170 compared records (6,790 match / 374 mismatch / 1 not found) — useful scale facts, but **redact before publishing**.
- **Angular:** `buildSelectedSheet3()` + date formatter in the report component; checkbox-driven sheet generation; `reportFetched` flag so the grid appears only after Get; scrollable table with sticky headers; Excel borders/merges applied with `xlsx` + `exceljs` (verified in a Node trial on the project's installed library versions).
- **SQL:** diagnosed why Invoice No / Invoice ID were blank — the stored procedure read them from `OMNI_OrderDetails`, where they are NULL. Fix: an `OUTER APPLY (SELECT TOP 1 … FROM InvoiceHeader WHERE OMNI_OrderNo = op.OrderNO AND Active = 1 ORDER BY ID DESC)` block plus `ISNULL(ih.InvoiceNo, oo.InvoiceNo)` fallback. Also found an undefined alias (`ih`) in a half-edited version of the procedure. The sheet-2 "System Transaction ID / From Location" columns were added in the procedure.
- Fixed a TypeScript compile error (a missing closing brace in the export guard).

**Technologies.** Angular, TypeScript, SQL Server (stored procedures, `OUTER APPLY`, `ROW_NUMBER`), SheetJS (`xlsx`), ExcelJS, Excel formatting.

**Outcome.**
- **Confirmed:** "ok sheet 3 is okay now."
- **Implemented, not confirmed by an export you reviewed in the transcript:** Sheet 2 restructure and borders, Get-button gating, removal of Online Order ID, the stored-procedure invoice fix (the SQL was given to you to run; the transcript does not show you confirming it ran in production).
- Some Sheet 2 columns (Transaction ID, Payment Order, Payment Mode, From Location) were NULL in the underlying tables and were removed rather than populated.

---

### P3 — SKU Invoice Details Report: Invoice Price/Discount & Date-Limit Fix

**Objective.** Add invoice-level price and discount to the SKU Invoice Details report and fix the report failing on live.

**Business problem.** Users needed invoice totals next to each SKU line. On the live database the report refused every search ("FromDate and ToDate should not allow more than 0 days") and the grid stayed blank.

**Your responsibilities (evidenced).**
- Added **INVOICE PRICE** and **INVOICE DISCOUNT** columns (and widened them), tested in SSMS with real filter values and compared with the grid.
- Switched between UAT and live and reproduced the problem there.
- Applied the fixes, verified, and asked for an exact change list to merge into another source.

**Technical implementation.**
- **SQL:** corrected a query that had a missing comma and referenced an un-joined `InvoiceHeader` alias; added `LEFT JOIN InvoiceHeader ih ON ih.InvoiceNo = id.InvoiceNo AND ih.StoreID = id.StoreID`; validated the join keys by running the query in SSMS (values returned, no NULLs).
- **API (C#):** new `InvoicePrice` / `InvoiceDiscount` on `SKUInvoiceList`; `SKUMasterDAL` reads them with `DBNull` handling.
- **Root cause of the "0 days" bug:** `this.reportdays = user_details.reportFilterDate ?? 60` — `??` only falls back on `null/undefined`, so a live user with `0` stayed at `0`. Changed to `Number(user_details.reportFilterDate) || 60`.
- **Angular hardening:** `ReportList` initialised to `[]` instead of `['']`; added an error callback so the spinner stops and a message shows; `?.toFixed(2)` null-safety in the grid.

**Technologies.** SQL Server (joins, date-range filtering), C# / ADO.NET, Angular, TypeScript, browser DevTools, SSMS.

**Outcome.** You confirmed **"ALL DONE"** and moved on to merging into the other source. **Not confirmed:** completion of that merge. Note: the original SQL builds the query by string concatenation (`'%" + RequestObj.SKUCode + "%'`) — that is how the existing code was written; do not present it as best practice (parameterised queries are the safer pattern).

---

### P4 — Brand-Wise Store Filtering for Reports

**Objective.** Add a *Brand* dropdown to the report page that filters the Store dropdown using a mapping table you created, `BrandWiseStoreMapping`.

**Business problem.** Stores needed to be grouped by brand: RIVA stores → RIVA, CHOICE stores → CHOICE, everything else → FRANCHISE.

**Your responsibilities (evidenced).**
- Defined the rules and created the `BrandWiseStoreMapping` table (BrandName, CountryID, StoreID, StoreCode, StoreName).
- Supplied `BrandMaster` / `StoreMaster` sample rows to design the data load; asked for a **single-controller, no-new-layers** approach.
- Challenged an unnecessary controller change ("why changing here GetStoreDataByCountry") — good engineering judgement; the assistant confirmed the report controller needed no change.
- Tested in the browser, caught that the Brand dropdown was missing and that stores stopped loading for all countries, and reported precise symptoms.

**Technical implementation.**
- **API:** optional `brand` query parameter on the store lookup action; a brand branch in `StoreMasterDAL.SelectStoreMasterLookUp` using a **parameterised** query against `BrandWiseStoreMapping`; existing country-only callers unchanged.
- **Angular:** `brandList`, `BrandName` form control, `OnChangeBrand()`, one `GetStoreDetails()` that reloads stores for Country/Brand and clears a store that is no longer valid.
- **SQL:** a data-load script mapping stores into the table with word-boundary matching on `StoreMaster.Brand_ID` text (e.g. `FRANCHISE MIXED BRANDS;ATELIER REBUL`), plus a preview-then-insert approach and a `NOT EXISTS` guard so it can be re-run.

**Technologies.** Angular, TypeScript, C#, ADO.NET (parameterised queries), SQL Server.

**Outcome — treat as "implemented, verification partial".**
- Stores loaded again after you switched the DAL branch; you reported "now okay."
- The transcripts show this feature was **built, reverted at your request, then rebuilt** in different forms across sessions, and the Brand dropdown was at one point missing because the HTML file on disk was stale. The latest change list you were given includes it, but the final live state is **not explicitly confirmed**. Check the code before you describe this as shipped.
- Brand only filters the **Store dropdown**; the report query itself does not filter by brand (this was the stated requirement; the extension was offered but not requested).

---

### P5 — Tap Prepaid Sales Report: Missing Employee Name in Excel Export

**Objective.** The "Sales Employee Name" column showed in the Excel export but was empty, although the on-screen report showed the names.

**Your responsibilities.** Reported the issue precisely, pasted the full component, tested the fix, and then requested the column be placed directly after Customer Name.

**Technical implementation.** Root cause: `salesemployeename: item.employeename` — JavaScript property names are case-sensitive and the API field is `employeeName`. Changed to `item.employeeName`, renamed the header key to `SalesEmployeeName`, and moved it after `CustomerName` in the export object (Excel column order follows key order).

**Technologies.** Angular, TypeScript, SheetJS (`xlsx`), pdfmake (the PDF path was already correct).

**Outcome.** **Confirmed** ("IT CAME NOW"). The reorder was given to you as a code snippet; whether you applied it is not confirmed.

---

## 3. Completed vs. not-confirmed — one table

| Item | Confirmed by you | Implemented but unconfirmed | Discussed only / out of scope |
|---|---|---|---|
| Age/Gender popup saves to `InvoiceCustomerDetails` | ✔ | | |
| Popup UI grid, gender-first layout, vertical age list | | ✔ (applied, not viewed) | |
| Store flag `EnableCustomerAgeGroup` hides the popup | | partly (SQL column added) | ✔ end-to-end not confirmed |
| Corporate invoice / pos-new / Tabby / Tamara / offline for age group | | | ✔ explicitly not covered |
| Omni Sheet 3 (dynamic by checkbox) | ✔ | | |
| Omni Sheet 2 restructure, borders, merges | | ✔ | |
| Omni "data only after Get" | | ✔ | |
| Omni invoice-number SP fix | | ✔ (SQL provided/run status unknown) | |
| SKU report Invoice Price/Discount | ✔ | | |
| SKU report 60-day fallback fix | ✔ | | |
| Merge of SKU changes to second source | | | ✔ requested only |
| Brand dropdown + store filter | partly ("now okay") | ✔ | final state uncertain |
| Brand filter applied to the report query itself | | | ✔ offered, not requested |
| Prepaid employee name in Excel | ✔ | | |
| Prepaid column reorder | | ✔ | |
| `CustomerAgeCategory` lookup table | ✔ (you created it) | | |

---

## 4. Strongest projects — what to lead with

1. **P1 Age-Group & Gender Capture (lead project).** Full stack in one story: requirement → table → stored procedure → API → Angular UI → tested → TL handoff → UI redesign. Plus a clean debugging narrative (`null` in payload).
2. **P2 OMNI–TAP Reconciliation.** Shows SQL depth (`OUTER APPLY`, wrong-source-table diagnosis), data reconciliation logic, Excel reporting, and precise requirement-writing. Finance-relevant.
3. **P3 SKU Invoice Details.** Best *short* troubleshooting story: `??` vs `||` with a `0` value, found by reading the code path and the user's stored limit; plus a SQL join validated in SSMS.
4. **P4 Brand-wise filter.** Use as a design/judgement example (reuse existing layers; parameterised query; keep old callers working). Say "implemented", not "deployed", unless you confirm.
5. **P5 Employee name export.** One-line bug, good for a 60-second "case-sensitive property name" story.

### Interview story prompts (each should take ~2 minutes)
- "A value was `null` in the request — how did you find where it was lost?" (P1)
- "Report worked in UAT but failed live. Why?" (P3: `reportFilterDate` was 0 and `??` doesn't treat 0 as missing)
- "Excel columns were empty even though the SP returned rows." (P2: SP read the wrong table)
- "Why didn't you add a new controller?" (P1/P4: reuse the existing layers, smaller blast radius)
- "What would you improve?" (string-concatenated SQL in the SKU DAL; automated tests; a feature flag path)

---

## 5. Screenshots to collect (use real screens from your own test/UAT environment, redacted)

**P1 — Age/Gender**
1. Payment page with the popup open (final layout: Gender first, Age Group list, Confirm & Save green).
2. Popup with nothing selected showing the validation (Confirm blocked).
3. Selected state (blue border/✓).
4. SSMS: `SELECT TOP 5 * FROM InvoiceCustomerDetails ORDER BY ID DESC` — blur invoice numbers and customer data.
5. Browser DevTools Network payload showing `customerAgeGroup` and `gender` populated (blur tokens).
6. Code diff or file list (VS Code) of the files changed.

**P2 — OMNI–TAP Reconciliation**
1. Report page before Get (empty) and after Get (grid + checkboxes).
2. Excel Sheet 3 for TAP Based and for System Based (blur amounts/IDs).
3. Excel Sheet 2 showing TAP / System group headers and borders.
4. SSMS: the `OUTER APPLY` fix in the stored procedure (before/after).
5. The "missing records" table with sticky header.

**P3 — SKU Invoice Details**
1. Report filter bar and grid with INVOICE PRICE / INVOICE DISCOUNT columns.
2. The 0-day error message (UAT/live) and the same search working after the fix.
3. SSMS query + result proving the join.
4. Code diff of line 70 (`??` → `Number(...) || 60`).

**P4 — Brand filter**
1. Brand dropdown and the Store dropdown after choosing a brand.
2. SSMS: `BrandWiseStoreMapping` rows (RIVA / CHOICE / FRANCHISE counts).
3. Code snippet of the parameterised DAL branch.

**P5 — Employee name export**
1. On-screen grid with Sales Employee Name.
2. Excel before (blank column) and after (filled) — blur names.

**Rule:** screenshot only your own UAT/test data where possible; blur store names, customer details, tokens and any connection strings.

---

## 6. Generated diagrams / mockups

See `diagrams.html` in the same folder. Every item on that page is labelled **"GENERATED — illustrative diagram, not a screenshot of company software"** and contains no company data. Do **not** present these as real screens; use them only alongside your real (redacted) screenshots to explain the workflow.

---

## 7. Descriptions for your colleague (copy into the portfolio site)

> Use these as project-card text. Replace "[Company]" with the employer name only if you have permission.

**Customer Age-Group & Gender Capture — POS Checkout**
*Full-stack feature · Angular · ASP.NET Web API · SQL Server*
A mandatory checkout popup that records the customer's age group and gender before an invoice is saved. Built across the web app, API and database: new fields travel through the existing invoice save path, and a stored-procedure insert into `InvoiceCustomerDetails` runs inside the existing transaction so failed invoices leave no orphan data. Includes validation, a redesigned card-grid UI (gender first, vertical age list, preselected default) and documented coverage limits.

**OMNI–TAP Payment Reconciliation Report**
*Reporting & data reconciliation · Angular · SQL Server · Excel export*
Extended a finance reconciliation report that compares TAP gateway payouts with system payment records. Added a dynamic "missing records" sheet driven by a TAP-Based / System-Based selector, restructured the multi-store Excel layout with grouped headers and borders, made results load only after the user clicks Get, and fixed blank invoice columns by correcting the stored procedure's data source.

**SKU Invoice Details Report — Invoice Totals & Live Fix**
*Reporting · SQL Server · C# · Angular*
Added invoice-level price and discount to a SKU-level sales report by joining the invoice header, validated against real data in SSMS. Diagnosed and fixed a live-only failure where users with a stored limit of `0` were blocked from every search, and hardened the grid against empty or failed responses.

**Brand-Wise Store Filtering**
*Filtering & data modelling · SQL Server · C# · Angular*
Introduced a brand-to-store mapping table and a Brand dropdown that narrows the Store dropdown by brand and country, reusing the existing controller, BLL and DAL with a parameterised query so current callers were unaffected.

**Prepaid Sales Report Export Fix**
*Bug fix · Angular · Excel export*
Resolved a missing Sales Employee Name column in the Excel export caused by a case-sensitive property mismatch, and repositioned the column to match the on-screen report.

---

## 8. LinkedIn / résumé summary

**LinkedIn "About"/experience text (short)**

> Software developer working on a retail POS and omnichannel platform built with Angular, ASP.NET Web API and SQL Server. I deliver features end to end — SQL tables and stored procedures, C# API changes and Angular UI — and I'm the person who traces a bad value from the browser request down to the database. Recent work includes a checkout popup that captures customer age group and gender into the invoice transaction, a payment-reconciliation report that compares TAP gateway payouts with system records and exports a multi-sheet Excel file, and live-environment fixes to sales reports. I enjoy debugging, writing precise T-SQL, and keeping changes small by reusing existing architecture.

**Résumé bullets (use only what you can defend)**
- Built a POS checkout popup capturing customer age group and gender, persisted via a stored procedure inside the invoice transaction (Angular, C# Web API, SQL Server).
- Extended an OMNI–TAP payment reconciliation report with a checkbox-driven "missing records" Excel sheet, grouped multi-store layout and corrected invoice joins in the stored procedure.
- Added invoice price/discount to the SKU Invoice Details report and fixed a live-only failure caused by a `??` fallback not handling `0` values.
- Implemented a brand-wise store filter using a mapping table and a parameterised DAL query without breaking existing callers.
- Debugged request payloads and SQL results with browser DevTools and SSMS to isolate data-loss points across the web, API and database layers.

**Skills line (all evidenced):** Angular · TypeScript · RxJS · C# · ASP.NET Web API · ADO.NET · SQL Server (T-SQL, stored procedures, joins, OUTER APPLY) · SSMS · Excel export (SheetJS/ExcelJS) · pdfmake · browser DevTools · REST endpoints · UAT/live troubleshooting.

**Do NOT list** (no evidence in these sessions): Postman/automated API testing, third-party API client development, CI/CD, unit-testing frameworks, cloud services, React/other frameworks.

---

## 9. Open items to verify before publishing

1. Is the age-group **store flag** working end to end? (API property name must match the DB column.)
2. Did the OMNI invoice-number stored-procedure change get run on the environment you demoed?
3. Final state of the Brand feature in your code — and was `BrandWiseStoreMapping` populated?
4. Was the SKU report change merged to the second source?
5. Did the Prepaid export reorder get applied?
6. Do you have permission to show anything from the company codebase?
