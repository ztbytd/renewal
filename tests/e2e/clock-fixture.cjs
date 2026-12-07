// Loaded only by the Electron test process, before the application opens its ledger.
// This prevents a restart in a later real month from legitimately generating extra bills.
const { isAbsolute } = require('node:path')
if (isAbsolute(process.env.XUDING_DATA_DIR || '') && process.env.XUDING_TEST_NOW) {
  const instant = Date.parse(process.env.XUDING_TEST_NOW)
  if (!Number.isFinite(instant)) throw new Error('Invalid test clock')
  const OriginalDate = Date
  globalThis.Date = class extends OriginalDate {
    constructor(...args) {
      super(...(args.length ? args : [instant]))
    }
    static now() {
      return instant
    }
  }
}
