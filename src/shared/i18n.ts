import { z } from 'zod'
import { appMessages } from './locales/app'
import { settingsMessages } from './locales/settings'
import { systemMessages } from './locales/system'
import { errorMessages } from './locales/errors'

export const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'de', 'fr', 'es', 'pt'] as const
export type Locale = (typeof locales)[number]
export type MessageValues = Record<string, string | number>
export const languageNames: Record<Locale, string> = {
  en: 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  pt: 'Português'
}
const tags: Record<Locale, string> = {
  en: 'en-US',
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW',
  ja: 'ja-JP',
  ko: 'ko-KR',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  pt: 'pt-BR'
}
const translatedLocales = ['en', 'zh-TW', 'ja', 'ko', 'de', 'fr', 'es', 'pt'] as const
export const messages: Record<string, readonly string[]> = {
  ...errorMessages,
  ...systemMessages,
  ...appMessages,
  ...settingsMessages
}
const reverseMessages = new Map<string, string>()
for (const [source, translations] of Object.entries(messages))
  for (const value of translations) {
    if (!reverseMessages.has(value)) reverseMessages.set(value, source)
  }
const validationLocales = {
  en: z.locales.en,
  'zh-CN': z.locales.zhCN,
  'zh-TW': z.locales.zhTW,
  ja: z.locales.ja,
  ko: z.locales.ko,
  de: z.locales.de,
  fr: z.locales.fr,
  es: z.locales.es,
  pt: z.locales.ptBR
}
let current: Locale = 'en'
export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}
export function getLocale(): Locale {
  return current
}
export function setLocale(locale: Locale): void {
  current = isLocale(locale) ? locale : 'en'
  z.config(validationLocales[current]())
}
export function localeTag(locale = current): string {
  return tags[locale]
}
export function t(source: string, values: MessageValues = {}, locale = current): string {
  const key = Object.hasOwn(messages, source) ? source : (reverseMessages.get(source) ?? source)
  const entry = messages[key]
  const index = translatedLocales.indexOf(locale as (typeof translatedLocales)[number])
  const text = locale === 'zh-CN' ? key : entry?.[index] || entry?.[0] || source
  return text.replace(/\{(\w+)\}/g, (token, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : token
  )
}
const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const patterns = Object.keys(messages)
  .filter((key) => /\{\w+\}/.test(key))
  .map((key) => {
    const names: string[] = []
    let cursor = 0,
      pattern = '^'
    for (const match of key.matchAll(/\{(\w+)\}/g)) {
      pattern += escaped(key.slice(cursor, match.index)) + '([\\s\\S]*?)'
      names.push(match[1])
      cursor = match.index! + match[0].length
    }
    return { key, names, expression: new RegExp(pattern + escaped(key.slice(cursor)) + '$') }
  })
/** Translate service messages at display boundaries, never subscription names or notes. */
export function translateMessage(source: string): string {
  if (Object.hasOwn(messages, source) || reverseMessages.has(source)) return t(source)
  for (const { key, names, expression } of patterns) {
    const match = expression.exec(source)
    if (match)
      return t(
        key,
        Object.fromEntries(
          names.map((name, i) => [
            name,
            [
              'label',
              'field',
              'kind',
              'scope',
              'status',
              'action',
              'decision',
              'cancellation',
              'cycle'
            ].includes(name)
              ? t(match[i + 1])
              : match[i + 1]
          ])
        )
      )
  }
  if (source.includes('\n\n')) return source.split('\n\n').map(translateMessage).join('\n\n')
  if (source.includes('；'))
    return source
      .split('；')
      .map(translateMessage)
      .join(getLocale() === 'zh-CN' || getLocale() === 'zh-TW' ? '；' : '; ')
  return source
}
