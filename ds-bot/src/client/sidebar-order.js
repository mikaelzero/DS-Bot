import { currentPart } from './text.js'

const timestamp = value => Number.isFinite(value) && value > 0 ? value : 0

export function sidebarActivityOf(roster, item, kind, stamps) {
  const at = kind === 'agent'
    ? (item.sessions ?? []).reduce((latest, id) => Math.max(latest, timestamp(stamps[id])), 0)
    : Math.max(timestamp(stamps[currentPart(item)]), timestamp(kind === 'bot' ? roster.botTails?.[item.id]?.lastAt : item.lastAt))
  return at || timestamp(item.createdAt)
}
