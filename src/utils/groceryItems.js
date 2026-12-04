// Plain functions for the grocery list, kept out of components so they're
// easy to read and test on their own.

export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// "milk, eggs and bread." -> ["Milk", "Eggs", "Bread"]
export function splitSpokenItems(text) {
  return text
    .split(/,|&|\band\b/i)
    .map((part) => part.trim().replace(/[.!?]+$/, '').trim())
    .filter(Boolean)
    .map(capitalize)
}

// Decide what adding `names` would do, given the current list:
// - add:     new items
// - restore: crossed-off items that get un-crossed instead of duplicated
// - skip:    already on the list (and duplicates within `names`)
export function planAdditions(names, items) {
  const plan = { add: [], restore: [], skip: [] }
  const seen = new Set()
  for (const name of names) {
    const key = name.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    const existing = items.find((item) => item.name.toLowerCase() === key)
    if (!existing) plan.add.push(name)
    else if (existing.checked) plan.restore.push(existing.name)
    else plan.skip.push(existing.name)
  }
  return plan
}

// Apply a plan to the list. Re-checks for duplicates in case the list
// changed since the plan was made.
export function applyPlan(items, plan) {
  const restoreKeys = new Set(plan.restore.map((name) => name.toLowerCase()))
  const next = items.map((item) =>
    restoreKeys.has(item.name.toLowerCase()) ? { ...item, checked: false } : item,
  )
  const existingKeys = new Set(next.map((item) => item.name.toLowerCase()))
  for (const name of plan.add) {
    if (existingKeys.has(name.toLowerCase())) continue
    existingKeys.add(name.toLowerCase())
    next.push({ id: newId(), name, checked: false })
  }
  return next
}

function listNames(names) {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
}

// A one-line summary like "Added Eggs and Bread. Milk is already on the list."
export function describePlan(plan) {
  const parts = []
  if (plan.add.length) parts.push(`Added ${listNames(plan.add)}.`)
  if (plan.restore.length) parts.push(`${listNames(plan.restore)} back on the list.`)
  if (plan.skip.length) {
    const verb = plan.skip.length === 1 ? 'is' : 'are'
    parts.push(`${listNames(plan.skip)} ${verb} already on the list.`)
  }
  return parts.join(' ') || 'Nothing to add.'
}
