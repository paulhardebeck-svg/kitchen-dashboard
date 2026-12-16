/*
 * SAMPLE DATA — development only.
 *
 * Loaded only by `npm run dev` with `?sample` in the URL (see
 * config/features.js); production builds drop this file. Everything here is
 * made up to fill the new design's slots. None of it is the family's real
 * calendar, plans or notes.
 */
import { addDays, startOfDay, startOfWeek } from '../utils/dates.js'

// Each sample calendar stands in for one person's Google calendar.
export const calendarOwners = {
  'sample-paul': 'paul',
  'sample-kate': 'kate',
  'sample-peyton': 'peyton',
}

function at(day, hours, minutes = 0) {
  const d = new Date(day)
  d.setHours(hours, minutes, 0, 0)
  return d
}

// Built around "now" so the sample week always looks current.
export function calendarEvents(now) {
  const today = startOfDay(now)
  const monday = startOfWeek(now)
  const day = (n) => addDays(monday, n)
  const list = [
    // Today
    { title: 'School drop-off', start: at(today, 7, 45), calendarId: 'sample-kate' },
    { title: 'Grocery run', start: at(today, 12), calendarId: 'sample-paul' },
    { title: 'School pickup', start: at(today, 15, 15), calendarId: 'sample-kate' },
    { title: 'Piano lesson', start: at(today, 17), calendarId: 'sample-peyton' },
    { title: 'Dinner · Chicken tacos', start: at(today, 18, 30), color: '#2563C9' },
    // Rest of the week (dots on the strip)
    { title: 'Book club', start: at(day(0), 19), calendarId: 'sample-kate' },
    { title: 'Library day', start: at(day(1), 10), calendarId: 'sample-peyton' },
    { title: 'Paul: oil change', start: at(day(1), 16) },
    { title: 'Recycling pickup', start: at(day(3), 7), calendarId: 'sample-paul' },
    { title: 'Art class', start: at(day(4), 16), calendarId: 'sample-peyton' },
    { title: 'Kate yoga', start: at(day(4), 18) },
    { title: 'Family brunch', start: at(day(6), 10), calendarId: 'sample-kate' },
    { title: 'Neighborhood cleanup', start: at(day(5), 9) },
  ]
  return list
    .filter((e) => e.start.getDay() !== today.getDay() || e.start >= today)
    .map((e, i) => ({ id: `sample-${i}`, ...e }))
}

// Stars earned this week, and the goal the progress bar fills toward.
export const choreStars = {
  peyton: { stars: 8, goal: 10 },
  paul: { stars: 5, goal: 10 },
  kate: { stars: 6, goal: 10 },
}

export const reward = { who: 'peyton', title: 'movie night pick', stars: 8, goal: 10 }

export const dinnerDetails = { cook: 'paul', time: '6:30' }

export const mealPlan = {
  monday: 'Pasta night',
  tuesday: 'Stir-fry',
  wednesday: 'Chicken tacos',
  thursday: 'Chili',
  friday: 'Pizza night',
  saturday: 'Salmon',
  sunday: 'Pot roast',
}

function daysUntil(now, month, day) {
  const today = startOfDay(now)
  let target = new Date(today.getFullYear(), month, day)
  if (target < today) target = new Date(today.getFullYear() + 1, month, day)
  return Math.round((target - today) / 86_400_000)
}

export function footerChips(now) {
  return [
    { id: 'countdown', kind: 'countdown', who: 'kate', count: daysUntil(now, 11, 25), text: 'days until Christmas' },
    { id: 'reminder', kind: 'reminder', who: 'paul', text: 'Trash & recycling go out tonight' },
    { id: 'note', kind: 'note', who: 'kate', text: 'Note from Kate: “Pick up a white shirt for the concert”' },
  ]
}

// Shows the (not yet wired) "Send list to Kroger cart" button.
export const krogerPreview = true
