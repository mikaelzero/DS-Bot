import { createElement as h } from 'react'
import { t } from './i18n.js'

export function WorkNotStarted({ turn, sessionId, useRoster }) {
  const failed = useRoster(state => {
    const failure = state.byId?.[sessionId]?.failures?.[sessionId]
    return failure?.code === 'WORK_NOT_STARTED' && failure.turn === turn
  })
  return failed ? h('div', { className: 'bt-event', role: 'status' }, t('Work did not start after a retry.')) : null
}
