const SLA_HOURS = 2

export function computeSlaDeadline(oldestPendingIso) {
  if (!oldestPendingIso) return null
  return new Date(new Date(oldestPendingIso).getTime() + SLA_HOURS * 60 * 60 * 1000)
}

export function formatSlaCountdown(deadline) {
  if (!deadline) return null
  const diffMs = deadline.getTime() - Date.now()
  const overdue = diffMs < 0
  const abs = Math.abs(diffMs)
  const hours = Math.floor(abs / (60 * 60 * 1000))
  const minutes = Math.floor((abs % (60 * 60 * 1000)) / (60 * 1000))
  const label = `${hours}h ${minutes}m`
  return overdue ? { overdue: true, label: `Overdue by ${label}` } : { overdue: false, label: `${label} left` }
}
