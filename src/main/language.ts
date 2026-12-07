import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { isLocale, setLocale, getLocale } from '../shared/i18n'
import type { Locale } from '../shared/i18n'
import { atomicWrite } from './files'

/** Device preference, available before an encrypted ledger is unlocked. */
export class LanguagePreferences {
  private readonly path: string
  constructor(directory: string) {
    this.path = join(directory, 'language.json')
    let locale: Locale = 'en'
    try {
      const value = JSON.parse(readFileSync(this.path, 'utf8'))
      if (isLocale(value.language)) locale = value.language
    } catch {
      /* A missing or invalid preference uses English. */
    }
    setLocale(locale)
  }
  get(): Locale {
    return getLocale()
  }
  async save(locale: Locale): Promise<Locale> {
    if (!isLocale(locale)) throw new Error('Unsupported language')
    await atomicWrite(this.path, Buffer.from(JSON.stringify({ language: locale }) + '\n'))
    setLocale(locale)
    return locale
  }
}
