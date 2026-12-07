import { t, localeTag, translateMessage } from '../../shared/i18n'
import { ChangeSummary } from './ChangeSummary'
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Button, DatePicker, Input, InputNumber, Modal, Progress, Switch, Table } from 'antd'
import dayjs from 'dayjs'
import { ArrowRight, CalendarDays, Download, Upload } from 'lucide-react'
import type { Currency, Snapshot } from '../../shared/model'
import { categories, currencies } from '../../shared/model'
import type { Budget } from '../../shared/analytics-model'
import { budgetInputSchema } from '../../shared/analytics-model'
import { actualTotals, billStatus, paymentMinor } from '../../shared/ledger'
import {
  analysisMonths,
  budgetProgress,
  monthEnd,
  monthlyProjection,
  shiftMonth,
  spendingRanking
} from '../../shared/analytics'
import { formatMoney, localDate, parseAmount } from '../../shared/billing'
import type { BillRecord } from '../../shared/ledger-model'
import { HelpTip, SelectField } from './controls'

export function AnalysisPanel({
  title,
  extra,
  children,
  className = '',
  id
}: {
  title: string
  extra?: ReactNode
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`panel ${className}`}>
      <div className="panel-head">
        <h2>{title}</h2>
        {extra}
      </div>
      {children}
    </section>
  )
}
export function BudgetEditor({
  month,
  budget,
  onClose,
  onSaved
}: {
  month: string
  budget?: Budget
  onClose: () => void
  onSaved: () => Promise<unknown>
}) {
  const [enabled, setEnabled] = useState(budget?.enabled ?? true),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('')
  const previous = budget
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget),
      amountMinor = parseAmount(String(data.get('total')))
    const allocations = categories.flatMap((category) => {
      const value = String(data.get('allocation:' + category) || '')
      return value ? [{ category, amountMinor: parseAmount(value) }] : []
    })
    const result = budgetInputSchema.safeParse({
      month,
      enabled,
      currency: data.get('budgetCurrency'),
      amountMinor,
      threshold: Number(data.get('threshold')),
      allocations
    })
    if (!result.success) {
      setError(
        amountMinor === null
          ? t('请输入最多两位小数的有效预算金额。')
          : result.error.issues.map((i) => translateMessage(i.message)).join('；')
      )
      return
    }
    setBusy(true)
    setError('')
    try {
      const r = await window.desktop.saveBudget(result.data)
      if (!r.ok) throw new Error(translateMessage(r.error))
      await onSaved()
      onClose()
    } catch (e) {
      setError(e instanceof Error ? translateMessage(e.message) : t('预算保存失败。'))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Modal
      open
      title={t('{month} 月度预算', { month: month })}
      onCancel={() => !busy && onClose()}
      footer={null}
      maskClosable={false}
      width={560}
    >
      <form className="ledger-form" onSubmit={(event) => void submit(event)}>
        <div className="budget-enabled">
          <span>{t('启用本月预算')}</span>
          <Switch
            aria-label={t('启用本月预算')}
            checked={enabled}
            onChange={setEnabled}
            disabled={busy}
          />
        </div>
        <div className="form-grid">
          <label>
            {t('总预算')}
            <InputNumber<string>
              name="total"
              aria-label={t('总预算')}
              stringMode
              controls={false}
              changeOnBlur={false}
              required
              min="0.01"
              max="9999999.99"
              defaultValue={previous ? (previous.amountMinor / 100).toFixed(2) : '500.00'}
              disabled={busy}
            />
          </label>
          <label>
            {t('预算币种')}
            <SelectField
              label={t('预算币种')}
              name="budgetCurrency"
              defaultValue={previous?.currency ?? 'CNY'}
              options={currencies.map((c) => ({ value: c, label: t(c) }))}
              disabled={busy}
            />
          </label>
          <label className="full">
            {t('提前提醒阈值（%）')}
            <InputNumber
              name="threshold"
              aria-label={t('预算提醒阈值')}
              controls={false}
              changeOnBlur={false}
              min={1}
              max={99}
              required
              defaultValue={previous?.threshold ?? 80}
              disabled={busy}
            />
          </label>
        </div>
        <div className="budget-allocation-title">
          <strong>{t('分类分配')}</strong>
          <span className="small muted">{t('可留空，分类合计须不超过总预算')}</span>
        </div>
        <div className="form-grid">
          {categories.map((category) => (
            <label key={category}>
              {t(category)}
              <InputNumber<string>
                aria-label={t('{category}预算', { category: t(category) })}
                name={'allocation:' + category}
                stringMode
                controls={false}
                changeOnBlur={false}
                min="0"
                max="9999999.99"
                placeholder={t('不单独分配')}
                defaultValue={
                  previous?.allocations.find((a) => a.category === category)
                    ? (
                        previous.allocations.find((a) => a.category === category)!.amountMinor / 100
                      ).toFixed(2)
                    : undefined
                }
                disabled={busy}
              />
            </label>
          ))}
        </div>
        <p className="footnote">
          {t(
            '预算币种独立保存，后续月份默认沿用。调整本月不改变已保存的其他月份；关闭后保留历史预算。桌面预算通知可在设置中开启。'
          )}
        </p>
        {error && (
          <div role="alert" className="error-banner">
            {translateMessage(error)}
          </div>
        )}
        <div className="form-actions">
          <Button onClick={onClose} disabled={busy}>
            {t('取消')}
          </Button>
          <Button htmlType="submit" type="primary" loading={busy}>
            {t('保存预算')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
export function BudgetStrip({
  snapshot,
  today,
  onOpen
}: {
  snapshot: Snapshot
  today: string
  onOpen: () => void
}) {
  const budget = snapshot.budgets.find((b) => b.month === today.slice(0, 7))
  if (!budget?.enabled)
    return (
      <button className="budget-invite" onClick={onOpen}>
        {budget ? t('本月预算已关闭 · 管理预算') : t('设置月度预算，了解本月剩余额度')}
        <ArrowRight size={14} />
      </button>
    )
  const projection = monthlyProjection(
    snapshot.subscriptions,
    snapshot.bills,
    snapshot.prices,
    budget.currency,
    today,
    snapshot.exchangeRates
  )
  const progress = budgetProgress(budget, snapshot.bills, projection),
    money = (v: number | null) => (v === null ? '—' : formatMoney(v, budget.currency))
  return (
    <button
      className={`budget-strip${progress.ratio !== null && progress.ratio >= 1 ? ' budget-over' : ''}`}
      onClick={onOpen}
      aria-label={t('查看本月预算分析')}
    >
      <div className="budget-strip-head">
        <strong>{t('本月预算 {amount}', { amount: money(budget.amountMinor) })}</strong>
        <span>
          {t('已支付 ')}
          {money(progress.actual.total)}
          {t(' · 剩余 ')}
          {money(progress.remaining)}
          <ArrowRight size={14} />
        </span>
      </div>
      <Progress
        percent={progress.ratio === null ? 0 : Math.min(100, Math.round(progress.ratio * 100))}
        showInfo={false}
        strokeColor="var(--brand)"
        size="small"
      />
      <small>
        {progress.actual.total === null
          ? t('实际支出有未折算账单，预算判断暂不可用。')
          : progress.ratio! >= 1
            ? t('实际已超出 {amount}。', { amount: money(Math.max(0, -progress.remaining!)) })
            : progress.ratio! >= budget.threshold / 100
              ? t('实际已使用 {value}%，接近预算。', { value: Math.round(progress.ratio! * 100) })
              : t('预算按独立币种统计。')}{' '}
        {projection.total === null
          ? t('本月预测有缺少汇率的项目。')
          : t('预计本月 {amount}{amount2}。', {
              amount: money(projection.total),
              amount2:
                projection.total > budget.amountMinor
                  ? t('，可能超出 {amount}', {
                      amount: money(projection.total - budget.amountMinor)
                    })
                  : t('，预计结余 {amount}', {
                      amount: money(budget.amountMinor - projection.total)
                    })
            })}
      </small>
    </button>
  )
}
export function AnalyticsPage({
  snapshot,
  month,
  onMonth,
  currency,
  onCurrency,
  onOpen,
  onEdit,
  onStatus,
  onImport,
  onExport,
  onBudget,
  today
}: {
  snapshot: Snapshot
  month: string
  onMonth: (month: string) => void
  currency: Currency
  onCurrency: (currency: Currency) => void
  onOpen: (id: string) => void
  onEdit: (bill: BillRecord) => void
  onStatus: (bill: BillRecord, status: 'pending' | 'skipped') => Promise<void>
  onImport: () => void
  onExport: (subscriptionIds: string[], billIds: string[]) => void
  onBudget: (month: string) => void
  today: string
}) {
  const [category, setCategory] = useState('all'),
    [subscriptionId, setSubscriptionId] = useState('all'),
    [status, setStatus] = useState('paid'),
    [query, setQuery] = useState(''),
    [view, setView] = useState('month'),
    [busy, setBusy] = useState(false)
  const { bills, subscriptions, prices, exchangeRates } = snapshot
  const actual = actualTotals(bills, currency, month + '-01', monthEnd(month)),
    projection =
      month === today.slice(0, 7)
        ? monthlyProjection(subscriptions, bills, prices, currency, today, exchangeRates)
        : null
  const budget = snapshot.budgets.find((b) => b.month === month),
    progress = budget?.enabled
      ? budgetProgress(
          budget,
          bills,
          month === today.slice(0, 7)
            ? monthlyProjection(subscriptions, bills, prices, budget.currency, today, exchangeRates)
            : undefined
        )
      : null
  const previous = actualTotals(
    bills,
    currency,
    shiftMonth(month, -1) + '-01',
    monthEnd(shiftMonth(month, -1))
  )
  const change =
    actual.count &&
    previous.count &&
    actual.total !== null &&
    previous.total !== null &&
    previous.total > 0
      ? ((actual.total - previous.total) / previous.total) * 100
      : null
  const months = analysisMonths(bills, currency, month),
    max = Math.max(1, ...months.map((m) => m.total ?? 0)),
    ranking = spendingRanking(bills, subscriptions, currency, month)
  const visibleSubs = subscriptions.filter(
    (s) =>
      (category === 'all' || s.category === category) &&
      (subscriptionId === 'all' || s.id === subscriptionId) &&
      s.name.toLowerCase().includes(query.toLowerCase())
  )
  const visible = bills.filter((b) => {
    const s = subscriptions.find((s) => s.id === b.subscriptionId)
    return (
      (b.status === 'paid' ? b.payment?.paidOn.startsWith(month) : b.due.startsWith(month)) &&
      (category === 'all' || b.category === category) &&
      (subscriptionId === 'all' || b.subscriptionId === subscriptionId) &&
      (status === 'all' || b.status === status) &&
      !!s?.name.toLowerCase().includes(query.toLowerCase())
    )
  })
  const money = (v: number | null, c = currency) => (v === null ? '—' : formatMoney(v, c))
  const drill = () =>
    requestAnimationFrame(() =>
      document.getElementById('analysis-bills')?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      })
    )
  const reset = () => {
    setQuery('')
    setCategory('all')
    setSubscriptionId('all')
    setStatus('paid')
    setView('month')
  }
  const focusCategory = (c: string) => {
    setCategory(c)
    setSubscriptionId('all')
    setStatus('paid')
    setView('month')
    drill()
  }
  async function update(bill: BillRecord, state: 'pending' | 'skipped') {
    setBusy(true)
    try {
      await onStatus(bill, state)
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <header className="page-head">
        <div>
          <h1>{t('支出分析')}</h1>
          <p>{t('查看预算、实际支出与每一笔明细')}</p>
        </div>
        <div className="page-actions">
          <Button onClick={() => onBudget(month)}>{t('预算设置')}</Button>
          <Button icon={<Upload size={14} />} onClick={onImport}>
            {t('导入 CSV')}
          </Button>
          <Button
            icon={<Download size={14} />}
            onClick={() =>
              onExport(
                visibleSubs.map((s) => s.id),
                visible.map((b) => b.id)
              )
            }
          >
            {t('导出')}
          </Button>
        </div>
      </header>
      <div className="analysis-toolbar">
        <DatePicker
          picker="month"
          aria-label={t('分析月份')}
          value={dayjs(month + '-01')}
          format={t('YYYY年M月')}
          allowClear={false}
          minDate={dayjs('1970-01-01')}
          maxDate={dayjs(today)}
          suffixIcon={<CalendarDays size={16} />}
          onChange={(value) => {
            if (value) {
              onMonth(value.format('YYYY-MM'))
              reset()
            }
          }}
        />
        <label className="inline-field">
          <span>{t('统计币种')}</span>
          <SelectField
            label={t('分析统计币种')}
            value={currency}
            onChange={(v) => onCurrency(v as Currency)}
            options={currencies.map((c) => ({ value: c, label: t(c) }))}
          />
        </label>
        <span className="small muted">{t('按支付日期统计 · 预计金额仅用于当前月份')}</span>
      </div>
      <div className="stats analysis-summary">
        <button
          className="stat featured"
          onClick={() => {
            reset()
            setStatus('paid')
            drill()
          }}
        >
          <div className="stat-heading">
            <span>{t('实际支出')}</span>
            <small>{t('{count} 笔已支付', { count: actual.count })}</small>
          </div>
          <strong>{money(actual.total)}</strong>
          <small className="muted">
            {change === null
              ? t('上月与本月均有记录时可比较')
              : t('较上月已记录支出{value} {value2}%', {
                  value: change >= 0 ? t('增加') : t('减少'),
                  value2: Math.abs(change).toFixed(1)
                })}
          </small>
        </button>
        <button className="stat" disabled={!projection} onClick={() => setView('projection')}>
          <div className="stat-heading">
            <span>{projection ? t('本月预测') : t('历史月份')}</span>
            <small>{projection ? t('点击查看组成') : t('仅统计实际支出')}</small>
          </div>
          <strong>{projection ? money(projection.total) : '—'}</strong>
          <small className="muted">
            {projection
              ? t('含待确认 {count} 笔、未来预计 {count2} 笔', {
                  count: projection.pending.length,
                  count2: projection.future.length
                })
              : t('历史预测不倒推')}
          </small>
        </button>
        <button className="stat" onClick={() => onBudget(month)}>
          <div className="stat-heading">
            <span>{t('预算剩余')}</span>
            <small>{budget?.enabled ? budget.currency : t('设置月度预算')}</small>
          </div>
          <strong>{progress ? money(progress.remaining, budget!.currency) : '—'}</strong>
          <small className="muted">
            {progress
              ? t('额度 {amount}', { amount: money(budget!.amountMinor, budget!.currency) })
              : t('预算按月份独立保存')}
          </small>
        </button>
      </div>
      {projection && projection.missing > 0 && (
        <div role="status" className="exchange-notice">
          {t(
            '本月预测有 {missing} 项缺少折算信息，已知金额 {amount}，完整预测与超预算判断暂不可用。',
            { missing: projection.missing, amount: money(projection.knownTotal) }
          )}
        </div>
      )}
      {actual.missing > 0 && (
        <div role="status" className="exchange-notice">
          {t(
            '有 {missing} 笔支付缺少该币种的历史折算信息。已知金额 {amount}，完整实际合计和比较暂不可用。',
            { missing: actual.missing, amount: money(actual.knownTotal) }
          )}
        </div>
      )}
      {progress && (
        <AnalysisPanel
          title={t('{month} 预算进度', { month: month })}
          extra={
            <span className="small muted">
              {t('固定币种 {currency}', { currency: budget!.currency })}
            </span>
          }
          className="spaced"
        >
          <div className="budget-progress-head">
            <span>
              {t('已支付 {amount} / {amount2}', {
                amount: money(progress.actual.total, budget!.currency),
                amount2: money(budget!.amountMinor, budget!.currency)
              })}
            </span>
            <strong>
              {progress.ratio === null ? t('待折算') : `${Math.round(progress.ratio * 100)}%`}
            </strong>
          </div>
          <Progress
            percent={progress.ratio === null ? 0 : Math.min(100, Math.round(progress.ratio * 100))}
            showInfo={false}
            strokeColor={
              progress.ratio !== null && progress.ratio >= 1 ? 'var(--error)' : 'var(--brand)'
            }
          />
          <div className="allocation-progress">
            {progress.allocations.map((a) => (
              <button key={t(a.category)} onClick={() => focusCategory(a.category)}>
                <span>{t(a.category)}</span>
                <span>
                  {money(a.total, budget!.currency)} / {money(a.amountMinor, budget!.currency)}
                </span>
                <Progress
                  percent={a.ratio === null ? 0 : Math.min(100, a.ratio * 100)}
                  showInfo={false}
                  strokeColor={a.ratio !== null && a.ratio >= 1 ? 'var(--error)' : 'var(--brand)'}
                  size="small"
                />
              </button>
            ))}
          </div>
          <p className="footnote">
            {t('未分配额度 {amount}。{value}', {
              amount: money(
                budget!.amountMinor - budget!.allocations.reduce((n, a) => n + a.amountMinor, 0),
                budget!.currency
              ),
              value:
                progress.ratio === null
                  ? t('缺少历史折算，暂不判断预算。')
                  : progress.ratio >= 1
                    ? t('实际支出已用尽预算。')
                    : progress.ratio >= budget!.threshold / 100
                      ? t('实际支出已达到提醒阈值。')
                      : t('总预算包含全部分类。')
            })}
          </p>
        </AnalysisPanel>
      )}
      {view === 'projection' && projection && (
        <AnalysisPanel
          title={t('本月预测组成')}
          className="spaced"
          extra={
            <Button type="text" onClick={() => setView('month')}>
              {t('收起')}
            </Button>
          }
        >
          <div className="projection-parts">
            <button
              onClick={() => {
                setStatus('paid')
                setView('month')
                drill()
              }}
            >
              {t('已支付')}
              <strong>{money(projection.actual.total)}</strong>
            </button>
            <button
              onClick={() => {
                setStatus('pending')
                setView('month')
                drill()
              }}
            >
              {t('待确认')}
              <strong>{money(projection.pendingAmount)}</strong>
            </button>
            <div>
              {t('剩余预计')}
              <strong>{money(projection.futureAmount)}</strong>
            </div>
          </div>
          <p className="footnote">
            {t('{value}预测使用当前参考汇率{value2}，不含已跳过项目。', {
              value:
                projection.olderPending > 0
                  ? t('以前月份另有 {olderPending} 笔待确认，未假定在本月支付。', {
                      olderPending: projection.olderPending
                    })
                  : '',
              value2: exchangeRates ? `（${exchangeRates.date}）` : ''
            })}
          </p>
          {projection.future.map((b) => (
            <button
              className="projection-row"
              key={b.subscription.id + b.due}
              onClick={() => onOpen(b.subscription.id)}
            >
              <span>
                {b.subscription.name} · {b.due}
              </span>
              <strong>{formatMoney(b.amountMinor, b.currency)}</strong>
            </button>
          ))}
        </AnalysisPanel>
      )}
      <AnalysisPanel
        title={t('近 12 个月实际支出')}
        className="spaced"
        extra={
          <HelpTip label={t('支出趋势')}>
            {t('点击月份查看对应账单。暂无记录不推断为零支出；缺少折算信息时不显示不完整总额。')}
          </HelpTip>
        }
      >
        <div className="analysis-chart" aria-label={t('十二个月支出趋势')}>
          {months.map((m) => (
            <button
              key={m.month}
              className={`analysis-month${m.month === month ? ' selected' : ''}`}
              aria-label={t('查看 {month} 支出', { month: m.month })}
              onClick={() => {
                onMonth(m.month)
                reset()
              }}
            >
              <small>
                {!m.count ? t('暂无记录') : m.total === null ? t('待折算') : money(m.total)}
              </small>
              <span className="analysis-track">
                <i
                  style={{
                    height:
                      m.count && m.total !== null ? `${Math.max(2, (m.total / max) * 100)}%` : '2px'
                  }}
                />
              </span>
              <span>{t('{value}月', { value: m.month.slice(5) })}</span>
            </button>
          ))}
        </div>
      </AnalysisPanel>
      <div className="analysis-columns spaced">
        <AnalysisPanel title={t('分类实际支出')}>
          {actual.categories
            .filter(
              (c) =>
                c.amount !== 0 ||
                bills.some(
                  (b) =>
                    b.status === 'paid' &&
                    b.category === c.category &&
                    b.payment?.paidOn.startsWith(month)
                )
            )
            .map((c) => (
              <button
                className="analysis-category"
                key={t(c.category)}
                onClick={() => focusCategory(c.category)}
              >
                <span>{t(c.category)}</span>
                <strong>{money(c.amount)}</strong>
                <small>
                  {c.amount !== null && actual.total
                    ? `${((c.amount / actual.total) * 100).toFixed(1)}%`
                    : '—'}
                </small>
                <Progress
                  percent={c.amount !== null && actual.total ? (c.amount / actual.total) * 100 : 0}
                  showInfo={false}
                  strokeColor="var(--brand)"
                  size="small"
                />
              </button>
            ))}
          {!actual.count && <div className="ledger-empty">{t('本月暂无已支付记录。')}</div>}
        </AnalysisPanel>
        <AnalysisPanel title={t('订阅支出排行')}>
          {ranking.map((r, index) => (
            <div className="ranking-row" key={r.subscription.id}>
              <span className="muted">{index + 1}</span>
              <button
                onClick={() => {
                  setSubscriptionId(r.subscription.id)
                  setStatus('paid')
                  setCategory('all')
                  setQuery('')
                  drill()
                }}
              >
                <strong>{r.subscription.name}</strong>
                <small>{t('{count} 笔支付', { count: r.count })}</small>
              </button>
              <strong>{money(r.total)}</strong>
              <Button type="text" size="small" onClick={() => onOpen(r.subscription.id)}>
                {t('详情')}
              </Button>
            </div>
          ))}
          {!ranking.length && <div className="ledger-empty">{t('本月暂无订阅支出排行。')}</div>}
        </AnalysisPanel>
      </div>
      <AnalysisPanel
        id="analysis-bills"
        title={t('账单明细')}
        className="spaced"
        extra={
          <Button type="text" size="small" onClick={reset}>
            {t('重置筛选')}
          </Button>
        }
      >
        <div className="analysis-filters">
          <Input
            aria-label={t('搜索账单订阅')}
            placeholder={t('搜索订阅名称')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SelectField
            label={t('分析分类筛选')}
            value={category}
            onChange={setCategory}
            options={[
              { value: 'all', label: t('全部分类') },
              ...categories.map((c) => ({ value: c, label: t(c) }))
            ]}
          />
          <SelectField
            label={t('分析订阅筛选')}
            value={subscriptionId}
            onChange={setSubscriptionId}
            options={[
              { value: 'all', label: t('全部订阅') },
              ...subscriptions.map((s) => ({ value: s.id, label: s.name }))
            ]}
          />
          <SelectField
            label={t('账单状态筛选')}
            value={status}
            onChange={setStatus}
            options={[
              { value: 'all', label: t('全部状态') },
              ...Object.entries(billStatus).map(([value, label]) => ({ value, label: t(label) }))
            ]}
          />
        </div>
        <Table<BillRecord>
          rowKey="id"
          size="small"
          dataSource={visible}
          pagination={{ pageSize: 10, showSizeChanger: false, hideOnSinglePage: true }}
          scroll={{ x: 780 }}
          columns={[
            {
              title: t('订阅'),
              dataIndex: 'subscriptionId',
              render: (id) => (
                <button className="text-button" onClick={() => onOpen(id)}>
                  {subscriptions.find((s) => s.id === id)?.name}
                </button>
              )
            },
            {
              title: t('日期'),
              render: (_, b) => (
                <span>
                  {b.payment?.paidOn ?? b.due}
                  <small className="table-note">{t('应扣 {due}', { due: b.due })}</small>
                </span>
              )
            },
            { title: t('分类'), dataIndex: 'category', render: (category: string) => t(category) },
            {
              title: t('状态'),
              dataIndex: 'status',
              render: (s) => (
                <span className={`badge bill-${s}`}>
                  {t(billStatus[s as keyof typeof billStatus])}
                </span>
              )
            },
            {
              title: t('原币金额'),
              render: (_, b) =>
                formatMoney(
                  b.payment?.amountMinor ?? b.amountMinor,
                  b.payment?.currency ?? b.currency
                )
            },
            {
              title: currency,
              render: (_, b) =>
                b.payment ? (
                  <span>
                    {money(paymentMinor(b, currency))}
                    <small className="table-note">
                      {b.conversion?.source === 'manual'
                        ? t('历史折算金额')
                        : b.conversion?.source === 'import-current'
                          ? t('导入时参考汇率')
                          : b.conversion?.source === 'import-none'
                            ? t('原币记录')
                            : (b.rates?.date ?? t('原币'))}
                    </small>
                  </span>
                ) : (
                  '—'
                )
            },
            {
              title: t('操作'),
              render: (_, b) => (
                <div className="record-actions">
                  <Button type="link" size="small" disabled={busy} onClick={() => onEdit(b)}>
                    {b.status === 'paid' ? t('编辑') : t('确认支付')}
                  </Button>
                  <Button
                    type="text"
                    size="small"
                    disabled={busy}
                    onClick={() => void update(b, b.status === 'pending' ? 'skipped' : 'pending')}
                  >
                    {b.status === 'pending' ? t('跳过') : t('撤销')}
                  </Button>
                </div>
              )
            }
          ]}
        />
      </AnalysisPanel>
      <ChangeSummary
        snapshot={snapshot}
        currency={currency}
        today={month === today.slice(0, 7) ? today : monthEnd(month)}
        onOpen={onOpen}
      />
      <AnalysisPanel title={t('导入记录')} className="spaced">
        <div className="import-batches">
          {snapshot.importBatches.length ? (
            snapshot.importBatches.slice(0, 10).map((batch) => (
              <div key={batch.id}>
                <strong>{batch.source}</strong>
                <span>
                  {t('新增 {added} · 更新 {updated} · 跳过 {skipped}', {
                    added: batch.added,
                    updated: batch.updated,
                    skipped: batch.skipped
                  })}
                </span>
                <small>{new Date(batch.createdAt).toLocaleString(localeTag())}</small>
              </div>
            ))
          ) : (
            <p className="small muted">{t('暂无 CSV 导入记录。')}</p>
          )}
        </div>
      </AnalysisPanel>
    </>
  )
}
