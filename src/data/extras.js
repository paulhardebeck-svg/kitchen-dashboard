import { SAMPLE_MODE } from '../config/features.js'
import * as sample from './sample.dev.js'

/*
 * Data for the parts of the design that have no real source yet.
 * Today that is either the dev-only sample data or nothing at all, so in
 * production every field is missing and those parts stay hidden.
 *
 * When a real source arrives (Calendar API, stars, meal plan...), return it
 * from here and the panels pick it up without changes.
 */
export const EXTRAS = SAMPLE_MODE ? sample : {}
