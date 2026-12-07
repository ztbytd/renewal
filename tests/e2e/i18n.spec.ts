import { test, expect, _electron as electron } from '@playwright/test'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { languageNames, locales, t } from '../../src/shared/i18n'

test('English is the default; all nine languages switch without losing a form and persist across restart', async () => {
  test.setTimeout(120000)
  const directory = await mkdtemp(join(tmpdir(), 'renewal-i18n-'))
  const { ELECTRON_RUN_AS_NODE: _, ...env } = process.env
  const launch = () => electron.launch({ args: ['.'], env: { ...env, XUDING_DATA_DIR: directory } })
  let app = await launch()
  try {
    let page = await app.firstWindow()
    await expect(page.getByRole('button', { name: 'Overview', exact: true })).toBeVisible()
    expect(await page.evaluate(() => window.desktop.language())).toEqual({ ok: true, data: 'en' })
    const saved = await page.evaluate(() =>
      window.desktop.save({
        name: 'Keep 我的原始名称',
        category: '效率工具',
        amountMinor: 1299,
        currency: 'EUR',
        cycle: 'month',
        interval: 1,
        anchorDate: '2028-02-29',
        status: 'active',
        autoRenew: true,
        reminderDays: 3,
        website: '',
        notes: '原始备注 — user content'
      })
    )
    expect(saved.ok).toBe(true)
    await page.reload()
    await page
      .getByRole('navigation')
      .getByRole('button', { name: t('我的订阅', {}, 'en'), exact: true })
      .click()
    await expect(
      page.getByRole('button', { name: /Keep 我的原始名称/ }).locator('.row-price')
    ).toContainText('Monthly')
    await page.getByRole('button', { name: t('新增订阅', {}, 'en'), exact: true }).click()
    await page
      .getByRole('textbox', { name: t('订阅名称', {}, 'en'), exact: true })
      .fill('Draft stays unchanged')
    for (const locale of locales) {
      const current = await page.evaluate(() => window.desktop.language())
      if (!current.ok) throw new Error(current.error)
      const language = page.locator('.sidebar .language-menu').getByRole('combobox')
      await language.click()
      await page.getByRole('option', { name: languageNames[locale], exact: true }).click()
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(
        page.getByRole('textbox', { name: t('订阅名称', {}, locale), exact: true })
      ).toHaveValue('Draft stays unchanged')
      expect(await page.evaluate(() => window.desktop.language())).toEqual({
        ok: true,
        data: locale
      })
      await page.setViewportSize({ width: 800, height: 720 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true
      )
    }
    const original = await page.evaluate(() => window.desktop.load())
    if (!original.ok) throw new Error(original.error)
    expect(original.data.subscriptions[0]).toMatchObject({
      name: 'Keep 我的原始名称',
      notes: '原始备注 — user content',
      category: '效率工具',
      amountMinor: 1299,
      currency: 'EUR',
      anchorDate: '2028-02-29'
    })
    await app.close()
    app = await launch()
    page = await app.firstWindow()
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt')
    await expect(
      page.getByRole('navigation').getByRole('button', { name: t('总览', {}, 'pt'), exact: true })
    ).toBeVisible()
    const invalid = await page.evaluate(() => window.desktop.setLanguage('invalid' as never))
    expect(invalid.ok).toBe(false)
    expect(await page.evaluate(() => window.desktop.language())).toEqual({ ok: true, data: 'pt' })
  } finally {
    await app.close()
    await rm(directory, { recursive: true, force: true })
  }
})
