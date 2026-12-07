import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'antd'
import { Languages } from 'lucide-react'
import { getLocale, isLocale, languageNames, locales, setLocale, t } from '../../shared/i18n'
import type { Locale } from '../../shared/i18n'

type LanguageContext = {
  locale: Locale
  changeLanguage(locale: Locale): Promise<void>
  error: string
}
const Context = createContext<LanguageContext | null>(null)
const preferenceKey = 'renewal.language'
function remembered(): Locale {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (isLocale(value)) return value
  } catch {}
  return 'en'
}
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, update] = useState<Locale>(() => {
    const value = remembered()
    setLocale(value)
    return value
  })
  const [error, setError] = useState('')
  const apply = useCallback((value: Locale) => {
    setLocale(value)
    update(value)
    document.documentElement.lang = value
    try {
      localStorage.setItem(preferenceKey, value)
    } catch {}
  }, [])
  useEffect(() => {
    let active = true
    void window.desktop
      .language()
      .then((result) => {
        if (active && result.ok) apply(result.data)
      })
      .catch(() => {})
    const stop = window.desktop.onLanguageChanged(apply)
    return () => {
      active = false
      stop()
    }
  }, [apply])
  const changeLanguage = useCallback(
    async (value: Locale) => {
      setError('')
      try {
        const result = await window.desktop.setLanguage(value)
        if (!result.ok) throw new Error(result.error)
        apply(result.data)
      } catch {
        setError(t('无法保存语言设置，请重试。'))
      }
    },
    [apply]
  )
  return <Context.Provider value={{ locale, changeLanguage, error }}>{children}</Context.Provider>
}
export function useI18n() {
  const context = useContext(Context)
  if (!context) throw new Error('I18nProvider is required')
  return context
}
export function LanguageMenu({ className = '' }: { className?: string }) {
  const { locale, changeLanguage, error } = useI18n()
  return (
    <div className={`language-menu ${className}`}>
      <label>
        <Languages size={16} aria-hidden="true" />
        <span>{t('语言')}</span>
      </label>
      <Select<Locale>
        aria-label={t('语言')}
        value={locale}
        virtual={false}
        options={locales.map((value) => ({ value, label: languageNames[value] }))}
        onChange={(value) => void changeLanguage(value)}
      />
      {error && <span role="alert">{error}</span>}
    </div>
  )
}
