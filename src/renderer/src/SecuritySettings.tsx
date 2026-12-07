import { t, translateMessage } from '../../shared/i18n'
import { useI18n } from './i18n'
import { useEffect, useState } from 'react'
import { Button, Input, Modal, Switch, Tag } from 'antd'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import type { SecurityAction, SecurityOptions, SecurityStatus } from '../../shared/vault-model'
import { securityOptionsSchema } from '../../shared/vault-model'
import { HelpTip, SelectField } from './controls'
export function SecuritySettings() {
  useI18n()
  const [state, setState] = useState<SecurityStatus | null>(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [mode, setMode] = useState<'enable' | 'password' | 'recovery' | 'rekey' | null>(null),
    [password, setPassword] = useState(''),
    [current, setCurrent] = useState(''),
    [repeat, setRepeat] = useState(''),
    [recovery, setRecovery] = useState(''),
    [confirmation, setConfirmation] = useState(''),
    [prepared, setPrepared] = useState(false),
    [options, setOptions] = useState(securityOptionsSchema.parse({})),
    [legacy, setLegacy] = useState<{ id: string; size: number }[]>([])
  useEffect(() => {
    void window.desktop.securityStatus().then((r) => {
      if (r.ok) {
        setState(r.data)
        setOptions(r.data.options)
      }
    })
  }, [])
  async function action(input: SecurityAction) {
    const r = await window.desktop.securityAction(input)
    if (!r.ok) throw new Error(r.error)
    setState(r.data)
    if (r.data.recoveryKey) setRecovery(r.data.recoveryKey)
    if (r.data.legacy) setLegacy(r.data.legacy)
    return r.data
  }
  async function run(work: () => Promise<unknown>) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await work()
    } catch (e) {
      setError(e instanceof Error ? e.message : t('安全设置失败。'))
    } finally {
      setBusy(false)
    }
  }
  function open(v: typeof mode) {
    setPassword('')
    setCurrent('')
    setRepeat('')
    setRecovery('')
    setConfirmation('')
    setPrepared(false)
    setError('')
    setMode(v)
  }
  const saveOption = (patch: Partial<SecurityOptions>) =>
    void run(async () => {
      const next = { ...options, ...patch }
      await action({ action: 'options', options: next })
      setOptions(next)
    })
  const row = (title: string, detail: string, control: React.ReactNode) => (
    <div className="setting-row">
      <span>
        {title}
        <small>{detail}</small>
      </span>
      {control}
    </div>
  )
  return (
    <div className="settings-tab-content settings-grid">
      <section className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <ShieldCheck size={18} />
            <h2>{t('本地账本加密')}</h2>
            <HelpTip label={t('本地账本加密')}>
              {t(
                '加密保护数据库、关联日志和新恢复副本。保护文件被复制后的内容；解锁运行期间，应用仍需在内存中使用数据。'
              )}
            </HelpTip>
          </div>
          <Tag color={state?.enabled ? 'green' : 'default'}>
            {state?.enabled ? t('已加密') : t('未开启')}
          </Tag>
        </div>
        {error && (
          <div className="error-banner" role="alert">
            {translateMessage(error)}
          </div>
        )}
        <p className="footnote">
          {t('启用后设置解锁密码并保存恢复密钥。密码与恢复密钥均丢失时，需从其他备份或设备恢复。')}
        </p>
        <div className="backup-actions">
          {!state?.enabled ? (
            <Button type="primary" onClick={() => open('enable')}>
              {t('启用本地加密')}
            </Button>
          ) : (
            <>
              <Button
                icon={<LockKeyhole size={15} />}
                disabled={busy}
                onClick={() => void run(() => action({ action: 'lock' }))}
              >
                {t('立即锁定')}
              </Button>
              <Button onClick={() => open('password')}>{t('修改解锁密码')}</Button>
              <Button onClick={() => open('recovery')}>{t('更换恢复密钥')}</Button>
              <Button onClick={() => open('rekey')}>{t('更换数据密钥')}</Button>
            </>
          )}
        </div>
        {state?.enabled && (
          <>
            <div className="setting-row">
              <span>{t('空闲自动锁定')}</span>
              <SelectField
                label={t('空闲自动锁定')}
                value={String(options.idleMinutes)}
                onChange={(v) =>
                  saveOption({ idleMinutes: Number(v) as SecurityOptions['idleMinutes'] })
                }
                options={[
                  { value: '0', label: t('关闭') },
                  ...[5, 15, 30, 60].map((n) => ({
                    value: String(n),
                    label: t('{value0} 分钟', { value0: n })
                  }))
                ]}
              />
            </div>
            {row(
              t('系统锁屏时锁定'),
              t('解锁后恢复同步和提醒。'),
              <Switch
                aria-label={t('系统锁屏时锁定')}
                checked={options.lockOnScreen}
                disabled={busy}
                onChange={(v) => saveOption({ lockOnScreen: v })}
              />
            )}
            {row(
              t('电脑休眠时锁定'),
              t('锁定期间暂停账本任务。'),
              <Switch
                aria-label={t('电脑休眠时锁定')}
                checked={options.lockOnSuspend}
                disabled={busy}
                onChange={(v) => saveOption({ lockOnSuspend: v })}
              />
            )}
            {row(
              t('通知显示名称和金额'),
              t('关闭后只提示有待处理事项。'),
              <Switch
                aria-label={t('通知显示名称和金额')}
                checked={options.showNotificationDetails}
                disabled={busy}
                onChange={(v) => saveOption({ showNotificationDetails: v })}
              />
            )}
            {row(
              t('在此 Windows 账户记住解锁信息'),
              t('开启后重启可自动解锁；保护范围是当前系统账户。'),
              <Switch
                aria-label={t('记住解锁信息')}
                checked={options.remember}
                disabled={busy}
                onChange={(v) => (v ? open('password') : saveOption({ remember: false }))}
              />
            )}
          </>
        )}
      </section>
      {state?.enabled && (
        <section className="panel">
          <div className="panel-head">
            <h2>{t('历史明文备份')}</h2>
            <HelpTip label={t('历史明文备份')}>
              {t(
                '只检查应用管理的备份目录。复制到其他目录或网盘的旧文件需自行处理；普通删除不保证物理擦除。'
              )}
            </HelpTip>
          </div>
          <div className="backup-actions">
            <Button
              disabled={busy}
              onClick={() => void run(() => action({ action: 'legacy', operation: 'list' }))}
            >
              {t('检查旧明文备份')}
            </Button>
            <Button
              disabled={busy || !legacy.length}
              onClick={() =>
                void run(async () => {
                  await action({ action: 'legacy', operation: 'convert' })
                  await action({ action: 'legacy', operation: 'list' })
                })
              }
            >
              {t('转换并移除明文')}
            </Button>
            <Button
              danger
              disabled={busy || !legacy.length}
              onClick={() =>
                void run(async () => {
                  await action({ action: 'legacy', operation: 'delete' })
                  await action({ action: 'legacy', operation: 'list' })
                })
              }
            >
              {t('删除旧明文备份')}
            </Button>
          </div>
          {legacy.map((v) => (
            <div key={v.id} className="legacy-item">
              <span>{v.id}</span>
              <small>{(v.size / 1024).toFixed(1)} KB</small>
            </div>
          ))}
        </section>
      )}
      <Modal
        title={
          mode === 'enable'
            ? t('启用本地加密')
            : mode === 'password'
              ? t('修改解锁密码')
              : mode === 'rekey'
                ? t('更换数据密钥')
                : t('更换恢复密钥')
        }
        open={mode !== null}
        onCancel={() => {
          if (!busy) {
            setMode(null)
            setPassword('')
            setCurrent('')
            setRecovery('')
          }
        }}
        footer={null}
        destroyOnHidden
        maskClosable={!busy}
      >
        {error && (
          <div role="alert" className="error-banner">
            {translateMessage(error)}
          </div>
        )}
        {recovery ? (
          <>
            <p>{t('请将恢复密钥保存在可信位置。输入最后 8 位确认保存。')}</p>
            <Input.TextArea
              aria-label={t('恢复密钥')}
              className="recovery-key"
              readOnly
              value={recovery}
              autoSize
            />
            <div className="backup-actions">
              <Button
                onClick={() => void run(() => action({ action: 'saveRecovery', key: recovery }))}
              >
                {t('另存恢复密钥')}
              </Button>
            </div>
            {mode === 'enable' && prepared ? (
              <>
                <Input
                  aria-label={t('恢复密钥最后八位')}
                  placeholder={t('最后 8 位')}
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                />
                <Button
                  type="primary"
                  aria-label={t('确认启用加密')}
                  loading={busy}
                  disabled={confirmation.trim().toUpperCase() !== recovery.slice(-8)}
                  onClick={() =>
                    void run(async () => {
                      await action({ action: 'enable', confirmation })
                      setMode(null)
                      setRecovery('')
                      setPassword('')
                    })
                  }
                >
                  {t('确认并加密账本')}
                </Button>
              </>
            ) : (
              <Button
                type="primary"
                onClick={() => {
                  setRecovery('')
                  setMode(null)
                }}
              >
                {t('已妥善保存')}
              </Button>
            )}
          </>
        ) : (
          <div className="secure-form">
            {mode !== 'enable' && (
              <label>
                <span>{mode === 'password' ? t('当前密码或恢复密钥') : t('当前解锁密码')}</span>
                <Input.Password
                  aria-label={t('当前解锁密码')}
                  autoComplete="off"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  maxLength={256}
                />
              </label>
            )}
            {(mode === 'enable' || mode === 'password') && (
              <>
                <label>
                  <span>{t('新解锁密码')}</span>
                  <Input.Password
                    aria-label={t('新解锁密码')}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    maxLength={256}
                  />
                </label>
                <label>
                  <span>{t('再次输入密码')}</span>
                  <Input.Password
                    aria-label={t('再次输入解锁密码')}
                    autoComplete="new-password"
                    value={repeat}
                    onChange={(e) => setRepeat(e.target.value)}
                    maxLength={256}
                  />
                </label>
                <p className="footnote">
                  {t('至少 12 个字符。已有备份密码保持独立；未配置时会用此密码启用加密备份。')}
                </p>
                <div className="setting-row">
                  <span>{t('记住此设备解锁信息')}</span>
                  <Switch
                    aria-label={t('配置时记住解锁信息')}
                    checked={options.remember}
                    onChange={(v) => setOptions((o) => ({ ...o, remember: v }))}
                  />
                </div>
              </>
            )}
            {mode === 'rekey' && (
              <p className="footnote">
                {t('重新加密本地账本，并生成新的恢复密钥。请先确认当前备份可用。')}
              </p>
            )}
            <Button
              type="primary"
              loading={busy}
              aria-label={t('提交安全设置')}
              onClick={() =>
                void run(async () => {
                  if (
                    (mode === 'enable' || mode === 'password') &&
                    (password.length < 12 || password !== repeat)
                  )
                    throw new Error(t('请输入至少 12 个字符，且两次密码须一致。'))
                  if (mode === 'enable') {
                    await action({ action: 'prepare', password, options })
                    setPrepared(true)
                  } else if (mode === 'password') {
                    await action({ action: 'password', current, password, options })
                    setMode(null)
                    setPassword('')
                    setCurrent('')
                  } else if (mode === 'recovery')
                    await action({ action: 'recovery', password: current })
                  else if (mode === 'rekey') await action({ action: 'rekey', password: current })
                })
              }
            >
              {mode === 'enable' ? t('生成恢复密钥') : t('确认修改')}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}

export function UnlockPage({ onUnlocked }: { onUnlocked: () => void }) {
  useI18n()
  const [password, setPassword] = useState(''),
    [recovery, setRecovery] = useState(false),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false)
  async function unlock() {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const r = await window.desktop.securityAction({ action: 'unlock', password, recovery })
      if (!r.ok) throw new Error(r.error)
      setPassword('')
      onUnlocked()
    } catch (e) {
      setError(e instanceof Error ? e.message : t('解锁失败。'))
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <header className="window-titlebar" aria-hidden="true" />
      <main className="unlock-page">
        <section className="panel">
          <span className="unlock-symbol">
            <LockKeyhole size={28} />
          </span>
          <h1>{t('解锁 Renewal')}</h1>
          <p>{t('账本已加密，解锁后继续使用。')}</p>
          {error && (
            <div role="alert" className="error-banner">
              {translateMessage(error)}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void unlock()
            }}
          >
            <Input.Password
              aria-label={recovery ? t('输入恢复密钥') : t('输入解锁密码')}
              placeholder={recovery ? t('恢复密钥') : t('解锁密码')}
              value={password}
              maxLength={256}
              autoComplete="off"
              autoFocus
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="primary"
              htmlType="submit"
              aria-label={t('解锁账本')}
              loading={busy}
              disabled={!password}
            >
              {t('解锁账本')}
            </Button>
          </form>
          <Button
            type="link"
            onClick={() => {
              setRecovery(!recovery)
              setPassword('')
              setError('')
            }}
          >
            {recovery ? t('使用密码解锁') : t('使用恢复密钥')}
          </Button>
          <small>{t('锁定期间暂停账本同步、备份与扣款提醒。')}</small>
        </section>
      </main>
    </>
  )
}
