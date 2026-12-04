import { useCallback, useEffect, useRef, useState } from 'react'
import { mergeFinalSegments } from '../utils/speechSegments.js'

// Chrome, Edge and Safari expose this (Chrome/Safari with the webkit prefix).
// Firefox doesn't, so `supported` is false there.
const Recognition =
  typeof window === 'undefined'
    ? undefined
    : window.SpeechRecognition || window.webkitSpeechRecognition

const ERROR_MESSAGES = {
  'not-allowed': 'Microphone access is blocked. Allow it in the browser’s site settings.',
  'service-not-allowed': 'Microphone access is blocked. Allow it in the browser’s site settings.',
  'audio-capture': 'No microphone found.',
  'no-speech': 'Didn’t catch that. Tap the mic and try again.',
  network: 'Voice input needs an internet connection.',
}
const FALLBACK_MESSAGE = 'Voice input stopped. Try again, or type the item.'

// Timing. The browser keeps listening across pauses; these decide when we stop.
const SILENCE_MS = 2000 // stop this long after the last word
const NO_SPEECH_MS = 8000 // stop if nothing at all is said
const MAX_LISTEN_MS = 30000 // longest a session can run
const STOP_GRACE_MS = 2000 // after asking the browser to stop, wait this long for it

/*
 * Speech-to-text with the browser's Web Speech API, split at pauses.
 *
 *   const { supported, listening, interim, error, start, stop } =
 *     useSpeechRecognition({ onResult: (segments) => ... })
 *
 * - start() begins listening. It keeps listening across short pauses and
 *   stops after SILENCE_MS of quiet (or when stop() is called).
 * - interim is everything heard so far, segments joined with ", ", for the UI.
 * - onResult(segments) is called once at the end with one string per pause,
 *   e.g. "milk … eggs … bread" -> ["milk", "eggs", "bread"].
 * - error is a short, human-readable message, or null.
 */
export default function useSpeechRecognition({ onResult, lang } = {}) {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [error, setError] = useState(null)
  const recognitionRef = useRef(null)
  // Controls for the current session: { requestStop, cancel }.
  const sessionRef = useRef(null)

  // Always call the latest onResult without restarting anything.
  const onResultRef = useRef(onResult)
  useEffect(() => {
    onResultRef.current = onResult
  })

  const start = useCallback(() => {
    if (!Recognition || recognitionRef.current) return

    const recognition = new Recognition()
    recognition.lang = lang || navigator.language || 'en-US'
    recognition.continuous = true // keep going across pauses
    recognition.interimResults = true // stream partial text for the UI
    recognition.maxAlternatives = 1

    let segments = [] // one entry per pause, final text only
    let partialText = '' // the chunk currently being spoken
    let failed = false
    let finished = false
    let silenceTimer
    let graceTimer

    const heardSoFar = () => [...segments, partialText.trim()].filter(Boolean)

    // Runs once, however the session ends.
    const finish = () => {
      if (finished) return
      finished = true
      clearTimeout(silenceTimer)
      clearTimeout(graceTimer)
      clearTimeout(maxTimer)
      recognitionRef.current = null
      setListening(false)
      setInterim('')
      if (failed) return
      const heard = heardSoFar()
      if (heard.length) onResultRef.current?.(heard)
      else setError(ERROR_MESSAGES['no-speech'])
    }

    // Ask the browser to stop (it sends its last words, then ends). If it
    // never reports back (seen in headless Chromium), end anyway.
    const requestStop = () => {
      if (finished) return
      clearTimeout(silenceTimer)
      recognition.stop()
      clearTimeout(graceTimer)
      graceTimer = setTimeout(() => {
        finish()
        recognition.abort()
      }, STOP_GRACE_MS)
    }

    const waitForSilence = (ms) => {
      clearTimeout(silenceTimer)
      silenceTimer = setTimeout(requestStop, ms)
    }
    const maxTimer = setTimeout(requestStop, MAX_LISTEN_MS)

    recognition.onresult = (event) => {
      const finals = []
      partialText = ''
      for (const result of event.results) {
        if (result.isFinal) finals.push(result[0].transcript)
        else partialText += result[0].transcript
      }
      segments = mergeFinalSegments(finals)
      setInterim(heardSoFar().join(', '))
      waitForSilence(SILENCE_MS)
    }

    recognition.onerror = (event) => {
      if (event.error === 'aborted') return
      // In continuous mode Chrome reports 'no-speech' after a long quiet
      // stretch even if words were heard earlier; keep those words.
      if (event.error === 'no-speech' && heardSoFar().length) return
      failed = true
      setError(ERROR_MESSAGES[event.error] || FALLBACK_MESSAGE)
    }

    recognition.onend = finish

    sessionRef.current = {
      requestStop,
      cancel: () => {
        finished = true
        clearTimeout(silenceTimer)
        clearTimeout(graceTimer)
        clearTimeout(maxTimer)
      },
    }

    setError(null)
    setInterim('')
    recognitionRef.current = recognition
    try {
      recognition.start()
      setListening(true)
      waitForSilence(NO_SPEECH_MS)
    } catch {
      sessionRef.current.cancel()
      recognitionRef.current = null
      setError(FALLBACK_MESSAGE)
    }
  }, [lang])

  const stop = useCallback(() => {
    if (recognitionRef.current) sessionRef.current?.requestStop()
  }, [])

  // Stop the mic, silently, if the component goes away mid-sentence.
  useEffect(
    () => () => {
      sessionRef.current?.cancel()
      const recognition = recognitionRef.current
      if (!recognition) return
      recognition.onresult = recognition.onerror = recognition.onend = null
      recognition.abort()
    },
    [],
  )

  return { supported: Boolean(Recognition), listening, interim, error, start, stop }
}
