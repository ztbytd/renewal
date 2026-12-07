import { join } from 'node:path'
import { _electron as rawElectron } from '@playwright/test'

/** Existing Chinese workflow assertions explicitly select Chinese; fresh apps still default to English. */
export const electron = {
  async launch(options: Parameters<typeof rawElectron.launch>[0]) {
    const clock = join(__dirname, 'clock-fixture.cjs').replaceAll('\\', '/')
    const application = await rawElectron.launch({
      ...options,
      args: options?.env?.XUDING_TEST_NOW ? ['-r', clock, ...(options.args ?? [])] : options?.args
    })
    const page = await application.firstWindow()
    await page.waitForFunction(() => typeof window.desktop?.setLanguage === 'function')
    const result = await page.evaluate(() => window.desktop.setLanguage('zh-CN'))
    if (!result.ok) throw new Error(result.error)
    await page.waitForFunction(() => document.documentElement.lang === 'zh-CN')
    return application
  }
}
