[English](CONTRIBUTING.md) | [简体中文](CONTRIBUTING.zh-CN.md)

# Contributing to Renewal

Use Node.js 24 LTS and npm. Run `npm ci`, then `npm run dev` to start the desktop development environment.

Before submitting, run:

```bash
npm run check
npm run test:e2e
```

Billing changes need boundary tests. Storage changes need an explicit migration plan. New system capabilities must go through the restricted preload API; do not expose arbitrary IPC, SQL, or file operations to the renderer.

Follow the established interface flow: the list opens details; details provide editing; saving or cancelling returns to details. The overview does not provide an add-subscription button.

Issues should include the system version, reproduction steps, and expected and actual behavior. Remove personal subscriptions, file paths, and credentials from logs or screenshots. Do not commit local databases or real backups.

Update package-lock.json when changing dependencies. Public code uses the MIT License.
