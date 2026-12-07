[English](architecture.md) | [简体中文](architecture.zh-CN.md)

# Renewal: Desktop architecture and development plan

Status: v0.8 implemented. Target: Windows 10/11 x64. Product name: Renewal; public project name: renewal. For compatibility with existing versions, data paths, backup formats, installation identity, and sync and update protocols retain `xuding`; environment variables retain `XUDING_*`.

## 1. Product goals and established interaction

Organize features around what is subscribed to, the long-term cost, the next charge date, and items that need attention.

- **Overview** provides summaries and reminders without an add-subscription button. Add is available in My subscriptions.
- **List → Details → Edit**: selecting a subscription opens its details; editing is an explicit action there.
- Saving or cancelling returns to details. Leaving details returns to the original entry point and preserves list filters and calendar selection.
- Subscriptions opened from the overview or calendar also go to details.
- First launch has no demo data. Core ledger features work without a network connection.
- Future charges are forecasts. Users confirm actual payments and provider cancellations; the first version does not make payments or cancel services automatically.

## 2. Technology choices and tradeoffs

| Technology                  | Purpose                                | Reason / cost                                                                                                                                                                                 |
| --------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electron 44                 | Desktop windows and system integration | Reuse the established web interface and develop in TypeScript throughout. Chromium needs version maintenance, with higher installer and memory costs.                                         |
| React 19 + TypeScript       | Views and interaction                  | Separate overview, list, details, editor, calendar, and settings; share types with the desktop bridge.                                                                                        |
| electron-vite + Vite        | Development and builds                 | Manage main, preload, and renderer builds together.                                                                                                                                           |
| Ant Design 6 + CSS + Lucide | Visual system                          | Consistent dropdowns, switches, and tips; a green theme follows light/dark mode and supports keyboards, reduced motion, and window resizing.                                                  |
| SQLite / node:sqlite        | Local persistence                      | A single database file, transactions, and parameterized statements. The built-in module avoids an extra native extension build; API changes need regression checks when Electron is upgraded. |
| Zod                         | Runtime validation                     | Shared constraints for forms, IPC, backups, and database deserialization.                                                                                                                     |
| Vitest / Playwright         | Testing                                | Pure business rules and repository unit tests; real Electron windows for end-to-end flows.                                                                                                    |
| electron-builder / NSIS     | Windows distribution                   | Installation-directory selection, shortcuts, and uninstall support. The initial release is unsigned.                                                                                          |

v0.8 supports the user's own WebDAV service for encrypted snapshot storage, without a Renewal account or self-hosted product service. All dependency versions are locked in package-lock.json.

## 3. Layers and process boundaries

```mermaid
flowchart TD
    UI[Renderer: React pages] --> Bridge[Preload: fixed typed API]
    Bridge --> IPC[Main: source checks and Zod validation]
    IPC --> Repo[Subscription repository]
    IPC --> Backup[Native file selection and backups]
    Repo --> DB[(SQLite)]
    Timer[Periodic checks while running] --> Repo
    Timer --> Notice[Operating-system notifications]
    Billing[Shared: pure billing functions] --> UI
    Billing --> Timer
```

- **Renderer**: pages, filters, local state, and formatting. No direct filesystem, SQL, or Node API access.
- **Preload**: expose only fixed operations, including local icon selection, reference rates, backup preview/restore, and restricted desktop navigation events. Do not expose generic `send` or `invoke`, script execution, or arbitrary file operations.
- **Main**: verify calls come from a trusted window's main frame, validate all written data, and manage the database and native dialogs.
- **Shared**: models, money handling, dates, costs, and forecasts. Overview, details, calendar, and reminders use the same logic.
- **Storage**: synchronous SQLite in the main process suits the current scale. If records grow beyond tens of thousands or reports become complex, move work to a utility process / worker while preserving repository interfaces.

Disable Node Integration; enable contextIsolation, sandbox, and webSecurity. Reject extra windows, page navigation, and web permission requests. Production CSP blocks remote scripts. External links allow only HTTP/HTTPS and require an explicit click.

### Interface language and device preference

English is the default. The interface supports nine languages: `en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, and `pt`. Language selection is available in the sidebar, Settings → General, and the startup unlock screen; the startup language can be changed without unlocking a ledger. Persist language as a local device preference rather than business ledger data; ledger backups and multi-device sync do not overwrite it. Switching language changes interface text and localized display, not amounts, ledger currencies, user-entered content, stored dates, CSV fields, backup formats, or installation, sync, and update protocol identifiers.

## 4. Data model and migrations

v0.1 stores small versioned documents in SQLite tables. JSON documents must pass Zod constraints, with IDs and update times in separate columns. This preserves transactions, audits, and migrations while keeping early field evolution simple.

| Table                | Fields and purpose                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------- |
| subscriptions        | Primary key `id`, `document` containing a validated subscription snapshot, and `updated_at` |
| subscription_changes | A snapshot for each write / archive / import for later auditing; snapshots are not bills    |
| settings             | Local application preferences, initially the notification toggle                            |
| reminders            | Unique `subscription ID:charge date` key and delivery time for per-period deduplication     |

Use `PRAGMA user_version` for database versioning. v0.2 uses database version 2. Existing version-1 tables and subscription documents remain directly compatible; new preference fields read with defaults, and the access end date is optional. Initialize a new database in a transaction. Stop opening a database newer than the current application supports to prevent older versions from damaging its structure. Enable WAL, busy timeout, and parameterized statements.

Subscription fields include UUID, name, category, integer minor-unit amount, currency, cycle (month / year), interval 1–12, billing anchor date, status (`active` / `trial` / `archived`), automatic renewal, reminder lead days, website, notes, and creation/update times.

v0.1.6 adds an optional `icon` field containing a PNG data URL. Older records without it remain readable. Select images through a main-process native dialog, validate the 5 MB limit and decode them, proportionally resize to fit within 128 pixels, then re-encode. Do not store source paths or load remote icons. The model restricts image types and encoded length; subscription snapshots and backups retain icons.

The subsequent confirmed-billing stage plans normalized `billing_rules` and `billing_records`:

- Billing rules have effective dates and preserve price and cycle changes.
- Confirmed bills retain the price, currency, and status at that time. Rule edits do not rewrite historical bills.
- Current snapshots and change history can assist migration without inferring historical payments the user has not confirmed.

v0.3 creates a consistent SQLite snapshot before migrating an older database and adds bills, price schedules, tracking progress, and action-history tables. ID-merged v2 backups contain full bill and price records while still accepting v1. See [Bills and actual spending](v0.3.md) for structure and upgrade constraints.

v0.4 advances the database to version 4 and backups to v3, adds monthly budgets, budget reminders, and import batches, and records explicit sources for historical bill conversions. CSV imports use main-process file selection, restricted tokens, revisions, and protection backups, with all writes in a transaction. See [v0.4](v0.4.md).

v0.5 retains database schema 4 and ledger backup v3, adding independent encrypted file envelopes, system-protected backup credentials, an upgrade-recovery window, signed update manifests, and redacted local diagnostics. Settings are split into four tabs; users explicitly download and install updates. See [v0.5](v0.5.md).

v0.8 advances the database to version 5 and business backups to v4, adding usage, decisions, sync baselines, transactional pending-sync state, and tombstones. Encrypted ledgers use SQLite3 Multiple Ciphers in SQLCipher 4 compatibility mode. Password/recovery-key wrapping and WebDAV sync run in the main process. See [v0.8](v0.8.md).

## 5. Cost and date rules

1. Store amounts as integers in the smallest currency unit. Parse strings by their components to avoid errors from directly multiplying floating-point values by 100. All four current currencies use two decimal places.
2. `monthly average = amount per period ÷ interval in months`; the annual equivalent is the unrounded monthly average multiplied by 12. Round to minor units only after aggregation.
3. The next 30 days include today through today + 29 days. Expected-charge totals use actual amounts for each billing period.
4. Billing dates are timezone-free `YYYY-MM-DD` values. Use UTC calendar arithmetic, but obtain today from the OS local timezone to avoid daylight-saving day offsets.
5. A subscription anchored on the 31st uses the last day of a shorter month, then calculates the next period from the original 31st. A February 29 annual subscription uses February 28 in common years and returns to the 29th in leap years.
6. A trial's anchor is the first paid date, with no forecast before it. Overview equivalents include the post-trial price and state that basis explicitly.
7. Disabling automatic renewal or archiving stops future charge generation and inclusion in long-term costs. The first version does not manage the remaining access end date.
8. Since v0.1.7, the overview display currency converts all renewing subscriptions rather than filtering them. Each subscription retains its original amount. Monthly, annual, 30-day cash flow, and categories use one reference-rate snapshot: convert, aggregate, then round to minor units. Annual equivalents use the unrounded monthly average × 12. No exchange rate is required for a matching currency or zero amount. The calendar keeps a separate currency filter without changing overview preferences.
9. v0.3 selects prices by effective date; generated bills retain their original amounts. Payments require explicit confirmation. Actual spending uses payment dates and each bill's rate snapshot. See [v0.3](v0.3.md) for complete rules.

## 6. Backups, reminders, and errors

**Reference rates**: the main process uses Electron `net.fetch` to request the fixed endpoint `https://api.frankfurter.dev/v2/providers/ecb/rates?base=EUR&quotes=CNY,USD,HKD`, then calculates cross-rates from EUR. The [official Frankfurter API](https://frankfurter.dev/) provides European Central Bank reference data; requests contain no ledger information. Responses must cover all three target currencies without duplicates, have one consistent date not in the future, and contain finite positive rates. After validation, write the entire batch to `settings.exchange-rates`, including the reference date and retrieval time. Never combine different batches. A damaged cache is treated as missing and does not prevent subscription loading.

Automatically update the first time conversion is needed each day; manual refresh can bypass the daily cache. Combine concurrent requests, use an eight-second timeout, and apply a five-minute cooldown to automatic requests after failure. Failure does not overwrite the cache. Offline use shows its date; mark it stale after seven days. Without a cache, all original-currency charges remain visible, totals needing missing rates show “—”, and categories wait for complete rates rather than silently omitting foreign currencies. The rate cache is excluded from subscription JSON backups.

**Backup v1**: `format=xuding`, version, export time, and a subscription array with optional icons and access dates. Export current subscriptions only, excluding notification settings, change snapshots, and reminder history. Import limits are 50 MB / 10,000 items. v0.2 supports daily and manual snapshots, a history drawer, and restore previews. Save a protection snapshot and check the ledger revision before restoring, then merge by ID in a transaction with no partial records on failure. See [v0.2](v0.2.md).

**Reminders**: off by default. After opt-in, check at startup, every minute while running, and on system resume/unlock. v0.2 supports tray background operation, optional startup with Windows, and notification navigation. Renewal and trial reminders retain old deduplication keys; access reminders deduplicate by access date, with one catch-up reminder for access expired within seven days. Record the deduplication key after the system reports display, also limit duplicate in-flight requests, and retry failures on a later check. Delivery depends on app operation and system notification settings.

**Errors**: preserve form input on validation errors, return controlled IPC results, show database failures in the interface, and use native error dialogs for startup failures. Import failure leaves no partial data. A duplicate instance focuses the existing window.

## 7. Development milestones

| Stage                             | Deliverables                                                                                                    | Status / acceptance                                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| v0.1 Local ledger                 | Desktop shell, pages, SQLite, billing, calendar, detail editing, archiving, backups, runtime reminders          | Initial repository implementation; billing/repository tests, real desktop flows, Windows builds                                   |
| v0.2 Everyday use                 | Tray, close behavior, optional system startup, automatic backups and restore previews, access-expiry management | Implemented; old database upgrades, background windows, recovery events, notification navigation/deduplication, backup protection |
| v0.3 Bill history                 | Price effective dates, actual-payment confirmation, historical trends                                           | Implemented; rule changes preserve generated bills; budgets arrive in v0.4                                                        |
| v0.4 Budgets and migration        | Monthly budgets, forecasts/analysis, CSV import/export, full restores                                           | Implemented; cross-month, duplicate imports, failure rollback, and full-restore validation                                        |
| v0.5 Backups and reliable updates | Encrypted backups, backup management, startup recovery, signed update manifests, redacted diagnostics           | Implemented; Windows publisher code signing still requires a certificate                                                          |
| v0.6–v0.8                         | Subscription decisions, local encryption, locking, user-selected encrypted WebDAV sync                          | Implemented; old database migration, wrong passwords, two-device offline merges, concurrency, and conflict validation             |
| Release completion                | App icon/branding, signing certificate, version updates, full install/uninstall validation                      | Icon included from the initial release; Windows publisher code signing remains unconfigured                                       |
| Optional extensions               | macOS / Linux, mobile, family sharing                                                                           | Based on actual needs; no default uploads of local data                                                                           |

## 8. Validation and open-source collaboration

- Billing tests cover month ends, leap years, custom intervals, trial boundaries, cross-currency conversion, 30-day boundaries, and amount input.
- SQLite tests cover add/edit/archive, backup merges, atomic rejection of invalid / duplicate IDs, preferences, and reminder deduplication.
- Electron tests cover empty ledgers, no add action on the overview, list-to-detail navigation, edit cancellation/saving, backups, persistence after restart, and archiving.
- Windows CI runs checks and real desktop tests, then builds NSIS and saves a workflow artifact.
- The project uses MIT. Commit source, lockfiles, icons, documentation, and tests only; exclude databases, personal ledgers, keys, node_modules, and installer artifacts.

## Official references

- [Electron security guide](https://www.electronjs.org/docs/latest/tutorial/security)
- [Electron releases](https://releases.electronjs.org/)
- [electron-vite](https://electron-vite.org/guide/)
- [Node SQLite API](https://nodejs.org/api/sqlite.html)
- [electron-builder](https://www.electron.build/)
