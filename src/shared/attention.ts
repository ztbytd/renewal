import { localeTag, t } from './i18n'
import type { Subscription } from './model'
import { daysBetween, formatMoney, nextBills } from './billing'

export function accessLabel(s: Subscription, today: string): string {
  if (!s.accessEndsOn) return t('到期日未记录')
  const days = daysBetween(today, s.accessEndsOn)
  return days < 0
    ? t('权益已到期 {days} 天', { days: -days })
    : days === 0
      ? t('权益今天到期')
      : t('权益剩余 {days} 天', { days })
}
export function attentionItems(subscriptions: Subscription[], today: string) {
  return subscriptions
    .filter((s) => s.status !== 'archived')
    .flatMap((s) => {
      if (!s.autoRenew && s.accessEndsOn && daysBetween(today, s.accessEndsOn) <= 7)
        return [{ subscription: s, date: s.accessEndsOn, label: accessLabel(s, today) }]
      if (
        s.autoRenew &&
        s.status === 'trial' &&
        daysBetween(today, s.anchorDate) >= 0 &&
        daysBetween(today, s.anchorDate) <= 7
      )
        return [
          {
            subscription: s,
            date: s.anchorDate,
            label:
              s.anchorDate === today
                ? t('试用今天结束')
                : t('试用将在 {days} 天后结束', { days: daysBetween(today, s.anchorDate) })
          }
        ]
      return []
    })
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        a.subscription.name.localeCompare(b.subscription.name, localeTag())
    )
}
export function reminderCandidates(subscriptions: Subscription[], today: string) {
  return subscriptions
    .filter((s) => s.status !== 'archived')
    .flatMap((s) => {
      if (!s.autoRenew) {
        if (!s.accessEndsOn) return []
        const days = daysBetween(today, s.accessEndsOn)
        if (days > s.reminderDays || days < -7) return []
        return [
          {
            id: s.id,
            key: `${s.id}:access:${s.accessEndsOn}`,
            title: t('{name} · 权益到期提醒', { name: s.name }),
            body: t('{access}，可查看详情或归档。', { access: accessLabel(s, today) })
          }
        ]
      }
      const bill = nextBills(s, today, 1)[0]
      if (!bill || daysBetween(today, bill.due) > s.reminderDays) return []
      const days = daysBetween(today, bill.due)
      return [
        {
          id: s.id,
          key: `${s.id}:${bill.due}`,
          title: t('{name} · {kind}', {
            name: s.name,
            kind: t(s.status === 'trial' && bill.due === s.anchorDate ? '试用结束提醒' : '续费提醒')
          }),
          body: t('{when}预计扣款 {amount}{trial}', {
            when: days === 0 ? t('今天') : t('{days} 天后', { days }),
            amount: formatMoney(bill.amountMinor, s.currency),
            trial: s.status === 'trial' && bill.due === s.anchorDate ? t('（试用结束）') : ''
          })
        }
      ]
    })
}
