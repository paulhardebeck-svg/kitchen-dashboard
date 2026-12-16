import { PEOPLE, personKey } from '../config/people.js'

/*
 * Whose event is this? Returns a key from config/people.js, or null for a
 * shared/unknown event (drawn in neutral gray).
 *
 * 1. The event's calendar: `calendarOwners` maps a calendar id to a person
 *    ({ 'abc@group.calendar.google.com': 'kate' }). Best signal, once each
 *    person has their own calendar.
 * 2. The event's color, if it is exactly one of the people's colors.
 * 3. A person's name as a whole word in the title ("Peyton dentist").
 */
export function eventPersonKey(event, calendarOwners = {}) {
  const byCalendar = calendarOwners[event.calendarId]
  if (byCalendar && PEOPLE[byCalendar]) return byCalendar

  if (event.color) {
    const color = event.color.toLowerCase()
    const match = Object.keys(PEOPLE).find((key) => PEOPLE[key].color.toLowerCase() === color)
    if (match) return match
  }

  const words = String(event.title ?? '').split(/[^\p{L}]+/u)
  for (const word of words) {
    const key = personKey(word)
    if (key) return key
  }
  return null
}
