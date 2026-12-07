import { useEffect, useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ConfigProvider, Select, Tooltip, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import zhTW from 'antd/locale/zh_TW'
import enUS from 'antd/locale/en_US'
import jaJP from 'antd/locale/ja_JP'
import koKR from 'antd/locale/ko_KR'
import deDE from 'antd/locale/de_DE'
import frFR from 'antd/locale/fr_FR'
import esES from 'antd/locale/es_ES'
import ptBR from 'antd/locale/pt_BR'
import { useI18n } from './i18n'
import { t } from '../../shared/i18n'
import { ChevronDown, CircleHelp } from 'lucide-react'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/zh-tw'
import 'dayjs/locale/ja'
import 'dayjs/locale/ko'
import 'dayjs/locale/de'
import 'dayjs/locale/fr'
import 'dayjs/locale/es'
import 'dayjs/locale/pt-br'

const antLocales = {
  en: enUS,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja: jaJP,
  ko: koKR,
  de: deDE,
  fr: frFR,
  es: esES,
  pt: ptBR
}
const dayLocales = {
  en: 'en',
  'zh-CN': 'zh-cn',
  'zh-TW': 'zh-tw',
  ja: 'ja',
  ko: 'ko',
  de: 'de',
  fr: 'fr',
  es: 'es',
  pt: 'pt-br'
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

export function ControlsProvider({ children }: { children: ReactNode }) {
  const dark = useMedia('(prefers-color-scheme: dark)')
  const { locale } = useI18n()
  dayjs.locale(dayLocales[locale])
  return (
    <ConfigProvider
      locale={antLocales[locale]}
      button={{ autoInsertSpace: false }}
      theme={{
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: dark ? '#9cd3af' : '#286347',
          colorLink: dark ? '#9cd3af' : '#286347',
          colorLinkHover: dark ? '#b0e2c1' : '#205339',
          colorBgContainer: dark ? '#1e2721' : '#ffffff',
          colorBgElevated: dark ? '#253128' : '#ffffff',
          colorText: dark ? '#e7eee8' : '#243229',
          colorTextSecondary: dark ? '#a6b2a9' : '#738076',
          colorBorder: dark ? '#354039' : '#dce3dd',
          controlItemBgActiveHover: dark ? '#3d5947' : '#dfebe2',
          fontFamily: '"Segoe UI", "Microsoft YaHei", sans-serif',
          fontSize: 13,
          borderRadius: 8,
          controlHeight: 38
        },
        components: {
          Select: {
            optionSelectedBg: dark ? '#344c3d' : '#eaf2ec',
            optionActiveBg: dark ? '#2f4135' : '#f3f7f4',
            optionHeight: 36
          },
          Switch: { trackHeight: 24, trackMinWidth: 44, handleSize: 20 }
        }
      }}
    >
      {children}
    </ConfigProvider>
  )
}

type Choice = { value: string; label: string }

// Keep native FormData submission while the visible control uses Ant Design.
export function SelectField({
  label,
  name,
  value,
  defaultValue,
  options,
  onChange,
  disabled
}: {
  label: string
  name?: string
  value?: string
  defaultValue?: string
  options: Choice[]
  onChange?: (value: string) => void
  disabled?: boolean
}) {
  const id = useId()
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  const [open, setOpen] = useState(false)
  const [localValue, setLocalValue] = useState(defaultValue ?? options[0]?.value)
  const selected = value ?? localValue
  return (
    <>
      {/* Scope motion changes to this controlled field so app routes and form drafts stay mounted. */}
      <ConfigProvider theme={{ token: { motion: !reducedMotion } }}>
        <Select<string>
          id={id}
          className="app-select"
          aria-label={label}
          value={selected}
          options={options}
          disabled={disabled}
          virtual={false}
          open={open}
          onOpenChange={setOpen}
          suffixIcon={
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`select-chevron${open ? ' is-open' : ''}`}
            />
          }
          onChange={(next) => {
            setLocalValue(next)
            onChange?.(next)
          }}
        />
      </ConfigProvider>
      {name && <input type="hidden" name={name} value={selected} disabled={disabled} />}
    </>
  )
}

export function HelpTip({
  label,
  children,
  placement = 'top'
}: {
  label: string
  children: ReactNode
  placement?: 'top' | 'bottom'
}) {
  return (
    <Tooltip
      title={children}
      trigger={['hover', 'focus', 'click']}
      placement={placement}
      styles={{ root: { maxWidth: 320 } }}
    >
      <button type="button" className="help-tip" aria-label={t('{label}说明', { label })}>
        <CircleHelp size={16} aria-hidden="true" />
      </button>
    </Tooltip>
  )
}
