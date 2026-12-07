[English](release-notes.md) | [简体中文](release-notes.zh-CN.md)

# Renewal v0.8.2

- Refresh the application icon across the sidebar, window, tray, and Windows installer.
- Complete Windows taskbar icon and application identity configuration so the development environment does not retain Electron's default icon.
- Keep the backup-encryption help tip and remove the repeated description below the section.
- Include subscription decisions, local encryption, and WebDAV sync from v0.8.0.

v0.5 and later can update in the app; earlier versions can be installed manually. Upgrades preserve the ledger. Encryption and sync are enabled explicitly by the user.

The business backup format is v4 and the database schema is version 5. v1/v2/v3 backups can still be imported; older applications cannot read the new ledger.

Keep recovery keys and independent encrypted backups. Manage local unlock, sync, and older backup passwords separately.

Sync requires the user's own compatible WebDAV service. This release supports personal use across multiple Windows computers.
