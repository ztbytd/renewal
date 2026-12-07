[English](README.md) | [简体中文](README.zh-CN.md)

# Renewal

A local-first, open-source desktop subscription manager. See your recurring monthly commitments, upcoming charges, and trials or renewals that need attention.

**Windows first · Works offline · Local SQLite storage · MIT**

For compatibility with existing versions, data paths, backup formats, installation identity, and sync and update protocols retain `xuding`; environment variables retain `XUDING_*`.

![Overview and actual spending (fictional demo data)](docs/screenshots/overview.png)

![Budgets and spending analysis (fictional demo data)](docs/screenshots/analysis.png)

![CSV import preview (fictional demo data)](docs/screenshots/csv-import.png)

![Subscription details and renewal decisions (fictional test data)](docs/screenshots/decisions.png)

![Compact charge calendar (fictional demo data)](docs/screenshots/calendar.png)

![Local ledger security (fictional test data)](docs/screenshots/security.png)

![Encrypted sync between two devices (loopback test service)](docs/screenshots/sync.png)

## Interface languages

English is the default. Available languages are English (`en`), Simplified Chinese (`zh-CN`), Traditional Chinese (`zh-TW`), Japanese (`ja`), Korean (`ko`), German (`de`), French (`fr`), Spanish (`es`), and Portuguese (`pt`). Choose a language in the sidebar, Settings → General, or the startup unlock screen. Language is a preference for the current device; it does not change ledger currencies, subscription data, backup formats, or sync and update protocols.

## Current features

- **Usage and decisions**: mark a subscription as used today, add or undo entries, view usage frequency, record renewal decisions and notes, set review dates, track cancellation requests and confirmation, and optionally archive after access ends. Missing usage records are not treated as inactivity.
- **Local security**: optional database encryption, startup unlock, locking on screen lock, sleep or inactivity, recovery keys, password changes, and notification privacy; encrypted recovery points and management of old plaintext files.
- **Multiple computers**: use your own HTTPS WebDAV service for encrypted business snapshots, first-connection merge previews, offline edits, ETag concurrency protection, three-way merges, conflict resolution, and sync key rotation.
- **Shortcuts and analysis**: Ctrl+K global search, remembered list filters and sorting, quick actions, explanations of changes in monthly commitments and actual payments, and separate exchange-rate effects.

- **Overview**: convert all renewing subscriptions into the selected display currency and summarize this month's actual spending, average monthly subscription costs with an annual equivalent, expected charges over the next 30 days, category spending, and six months of actual spending. The display currency defaults to CNY and remembers manual selection; adding or editing a subscription does not change it.
- **Monthly budgets**: a total budget and category allocations in an independent currency, carried forward to later months while preserving historical configurations. The overview shows actual progress and the current month's forecast; desktop threshold notifications can be enabled separately.
- **Spending analysis**: twelve months of actual spending, category shares, subscription rankings, and bill details with filtering and actions. Forecasts distinguish paid, pending, and remaining expected charges.
- **CSV migration**: import and export subscriptions and bills separately, with field mapping, UTF-8 / GB18030 support, date-order selection, duplicate detection, row correction, and creation of linked subscriptions. Imports are previewed, backed up, and written in a transaction; a full restore can undo an entire batch. Exports support Chinese text in Excel, and templates can be saved.
- **My subscriptions**: add, search, filter by category and status, and archive subscriptions. Selecting an item opens its details first.
- **Subscription icons**: upload, replace, or remove PNG / JPG images up to 5 MB when adding or editing. Images are proportionally reduced to fit within 128 pixels, stored in the local database, and included in JSON backups. Older data without icons remains readable.
- **Subscription details**: costs and renewal status, bill records, the next three periods, price changes, notes, and provider links. Choose Edit subscription to edit; saving or cancelling returns to details.
- **Bills**: tracking starts when enabled. Due charges become pending bills, and missed bills are generated when the application restarts. Confirm payments, change actual amounts, currencies or payment dates, skip or undo bills, and add historical payments. Archiving preserves historical actual spending.
- **Price schedules**: set a new price, currency, and effective date in a dedicated dialog. Historical bills keep their original amounts; bill actions remain visible in the detail history.
- **Access expiry**: enter an access end date independently after disabling renewal. Lists and details show remaining days; the overview collects trials nearing their end, access about to expire, and expired access. Automatic archiving after access ends must be explicitly enabled.
- **Charge calendar**: compact date cells show daily totals and confirmation status. Wide windows place the calendar on the left and details on the right; narrow windows stack them. Filter by date, return to the whole month's schedule, and open subscription details.
- **Billing rules**: monthly, annual, and custom intervals, free trials, month-end handling, and leap years.
- **Multiple currencies**: CNY, USD, EUR, and HKD. Subscriptions retain their original amount and currency; the overview uses one reference-rate snapshot for conversion, while charge details also show original currencies. The calendar has a separate currency filter.
- **Reference exchange rates**: daily European Central Bank reference rates from [Frankfurter](https://frankfurter.dev/), updated when conversion is first needed, cached locally, and manually refreshable. Offline use shows the cached date. Incomplete totals are withheld when rates are missing; original-currency charges remain available.
- **Background operation and startup**: double-click the tray icon to restore the window; the tray menu opens the app, adds subscriptions, or exits. On first close, choose background operation or exit and optionally remember the choice. The installed Windows version optionally starts with Windows and can start minimized to the tray; both are off by default.
- **Desktop reminders**: after explicit opt-in, check renewals, trial ends, and access expiry while foregrounded or running in the tray. Check again after resume or unlock, avoid duplicates within a period, and open the relevant details when a notification is clicked.
- **Backups**: automatic backups are on by default, combining changes into a daily snapshot and retaining the latest 14 days by default. Manual backups are kept indefinitely. Change directories, back up immediately, browse history, save copies, or delete backups. Before import or restore, preview added, overwritten, and retained counts and save a protection snapshot; stop if that fails. Keep an additional ten recent protection snapshots from imports, sync, or restores. Password-encrypted backups are supported, with credentials optionally protected by the current Windows account. An incorrect password or failed file validation never writes to the ledger.
- **Updates and recovery**: check stable releases in the app, then explicitly download and install. A signed manifest and SHA-512 checks protect the update, and a recovery copy is saved before installation. Startup ledger failures open a separate recovery window. Redacted local diagnostics can be exported.
- **Window and navigation**: a light gray title bar retains native window controls. The arrow in the sidebar divider or `Ctrl+B` smoothly collapses the sidebar into an icon rail, remembers its state after restart, and respects reduced-motion settings.
- **Consistent controls**: Ant Design text and numeric inputs, localized date pickers, dropdowns, switches, and help tips. Dropdown arrows reflect open state; controls support keyboard operation and the system light or dark theme.

The first launch starts with an empty ledger; demo data is never mixed into real records. Expected charges count toward **actual spending** only after payment confirmation. Actual amounts belong to the month of their payment date and retain the reference-rate snapshot from confirmation. Disabling renewal or archiving locally does not cancel a provider's billing.

Average monthly costs, annual equivalents, and charge schedules include all currencies for subscriptions that renew and are not archived. Subscriptions with renewal disabled remain in the list and subscription count but are excluded from expected spending. Reference conversions exclude bank fees and are not actual settlement amounts. Icons are included in backups; imports support up to 50 MB. Backups containing icons require v0.1.6 or later.

v0.8 combines subscription decisions, local security, and multi-device sync; see the full rules in [v0.8](docs/v0.8.md). The database schema is version 5 and the business backup format is v4; older backups can still be imported. v0.5 can update in the app. Local encryption and WebDAV sync are opt-in. Keep recovery keys and independent encrypted backups.

For v0.4 budgets, CSV, full restores, and upgrade rules, see [Budgets, analysis, and data migration](docs/v0.4.md). v3 backups include budgets, import batches, and bill-conversion sources, and require v0.4 or later to restore. v1 / v2 backups remain supported. Earlier rules are in [v0.3](docs/v0.3.md) and [v0.2](docs/v0.2.md).

CSV templates: [Subscriptions](docs/templates/subscriptions.csv) · [Bills](docs/templates/bills.csv).

## Architecture

```text
React interface
    ↓ Typed API (contextBridge)
Electron preload: fixed IPC channels
    ↓ Validate source, structures, and fields
Electron main process: repositories / file dialogs / desktop reminders
    ↓
SQLite: subscriptions / bills / prices / action history / settings / reminder deduplication
```

| Layer         | Technology                                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------------------- |
| Desktop shell | Electron 44                                                                                                    |
| Interface     | React 19, TypeScript, Ant Design 6, Lucide, CSS                                                                |
| Build         | electron-vite, Vite                                                                                            |
| Local storage | SQLite; `node:sqlite` for plaintext, SQLite3 Multiple Ciphers in SQLCipher 4 compatibility mode for encryption |
| Validation    | Zod, with validation repeated before database writes                                                           |
| Testing       | Vitest, Playwright Electron                                                                                    |
| Installer     | electron-builder / NSIS, Windows x64                                                                           |

See [Architecture and development plan](docs/architecture.md) for the full design and milestone boundaries.

## Local development

Requires Node.js **24 LTS** (24.0.0 or later), npm, and Git. Initial installation downloads Electron.

```bash
npm ci
npm run dev
```

```bash
npm run check       # TypeScript + billing / SQLite tests
npm run test:e2e    # Build and validate main flows in real Electron windows
npm run build      # Generate out/
npm start          # Run the build
npm run pack       # Generate an unpacked application directory
npm run dist:win   # Generate a Windows x64 NSIS installer in release/
```

Electron tests require a graphical session; GitHub Actions uses a Windows runner. Installers do not yet have Windows publisher code signing. In-app updates have separate manifest signatures and installer verification. Stable-release manifests are signed in a protected release environment; the private key is not in the repository. macOS / Linux adaptation and packaging have not been verified.

## Data and privacy

- Data is stored in Electron's `userData` directory, usually `%APPDATA%\xuding\xuding.db` on Windows, outside the source repository.
- Set `XUDING_DATA_DIR` to an absolute directory for an independent data space, useful for tests or portable use. Otherwise the default directory is used.
- No Renewal account, telemetry, or subscription-service scraping. Optional sync connects only to the user's configured WebDAV service and encrypts uploads on the client.
- The main process requests only public EUR, CNY, USD, and HKD rates from a fixed Frankfurter HTTPS endpoint. Subscription names, amounts, and other ledger contents are not sent. SQLite stores the local cache; subscriptions remain manageable offline.
- Local database encryption and separate encrypted backups are optional. Ordinary JSON/CSV exports are plaintext. System credential protection is bounded by the current Windows account; historical plaintext copies must be handled separately.
- v4 backups include subscriptions, bills, prices, tracking progress, business history, payment-rate snapshots, budgets, import batches, usage, decisions, and reference-rate history. Application preferences, sync credentials, and local unlock information are excluded.
- Before upgrading an older database, save a safe SQLite snapshot beside it, then migrate in a transaction. Payments from before tracking began must be entered by the user.
- Imports merge by subscription ID. Matching IDs and their associated bills and price history are overwritten; other subscriptions are retained in full. Older backups do not clear existing bills or budgets. v3/v4 support an explicit full restore that removes records outside the snapshot to undo an entire import batch. Changes are previewed, and a protection snapshot is saved before restoring.
- Desktop reminders depend on the application running and system notification settings. They are not sent while the app is exited or the system is asleep.

## Project structure

```text
src/main/          Application lifecycle, restricted IPC, SQLite repositories
src/preload/       Typed bridge between pages and the main process
src/shared/        Models, validation, pure billing calculations
src/renderer/src/  React pages and styles
tests/             Business, storage, and real desktop flow tests
docs/              Architecture, feature boundaries, and roadmap
.github/workflows/ Automated checks and Windows builds
```

## Next steps

Windows publisher signing, multi-platform support, and broader sync-service compatibility. See [v0.8](docs/v0.8.md) for the current release scope.

Report problems in Issues or submit a PR. See [Contributing](CONTRIBUTING.md). Code is licensed under the [MIT License](LICENSE).
