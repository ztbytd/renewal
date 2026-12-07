import { afterEach, describe, expect, it } from 'vitest'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { LanguagePreferences } from '../src/main/language'
import {
  getLocale,
  isLocale,
  languageNames,
  locales,
  messages,
  setLocale,
  t,
  translateMessage
} from '../src/shared/i18n'
import { formatDate, formatMoney } from '../src/shared/billing'
import { autoMapping, exportCsv, parseCsv } from '../src/shared/csv'

afterEach(() => setLocale('en'))
describe('language preferences and resources', () => {
  it('defaults to English, rejects unknown locale codes and preserves arbitrary user text', () => {
    expect(getLocale()).toBe('en')
    expect(locales).toHaveLength(9)
    expect(isLocale('unknown')).toBe(false)
    expect(t('跳过')).toBe('Skip')
    expect(t('保留')).toBe('Keep')
    expect(t('保留数量')).toBe('Kept')
    expect(Object.keys(languageNames)).toEqual([...locales])
    for (const locale of locales) {
      setLocale(locale)
      expect(t('My 私有 subscription')).toBe('My 私有 subscription')
      expect(t('My note {variable}')).toBe('My note {variable}')
    }
  })
  it('has every translation and preserves message placeholders in all languages', () => {
    const placeholders = (value: string) =>
      [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
    for (const [source, translations] of Object.entries(messages)) {
      expect(translations, source).toHaveLength(8)
      for (const value of translations) {
        expect(value.trim().length, source).toBeGreaterThan(0)
        expect(placeholders(value), source).toEqual(placeholders(source))
      }
    }
  })
  it('localizes date and money presentation without changing calendar dates or numeric amounts', () => {
    setLocale('en')
    expect(formatDate('2028-02-29')).toContain('2028')
    expect(formatMoney(12345, 'USD')).toBe('$123.45')
    setLocale('de')
    expect(formatMoney(12345, 'USD')).toContain('123,45')
    setLocale('zh-CN')
    expect(formatDate('2028-02-29')).toContain('29')
    expect(translateMessage('账本已锁定。')).toBe('账本已锁定。')
    setLocale('en')
    expect(translateMessage('账本已锁定。')).toBe('The ledger is locked.')
  })
  it('recognizes exported CSV column labels across language changes', () => {
    for (const locale of locales) {
      setLocale(locale)
      const csv = parseCsv(
        exportCsv({ kind: 'subscriptions', template: true, currency: 'CNY' }, [], [])
      )
      setLocale('en')
      expect(autoMapping(csv.headers, 'subscriptions')).toMatchObject({
        name: 1,
        amount: 2,
        currency: 3
      })
      expect(csv.rows[0][7]).toBe('效率工具')
    }
  })
  it('persists independently of the ledger and safely falls back for damaged preferences', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'renewal-language-'))
    try {
      const preferences = new LanguagePreferences(directory)
      expect(preferences.get()).toBe('en')
      await preferences.save('ja')
      expect(new LanguagePreferences(directory).get()).toBe('ja')
      expect(JSON.parse(await readFile(join(directory, 'language.json'), 'utf8'))).toEqual({
        language: 'ja'
      })
      await expect(preferences.save('invalid' as never)).rejects.toThrow('Unsupported language')
      await writeFile(join(directory, 'language.json'), '{broken')
      expect(new LanguagePreferences(directory).get()).toBe('en')
    } finally {
      await rm(directory, { recursive: true, force: true })
    }
  })
})
