import { useCallback, useEffect, useRef, useState } from 'react'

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

// Safety nets: browsers normally report back when they stop, but if one never
// does (seen in headless Chromium), stop anyway so the mic can't get stuck.
const MAX_LISTEN_MS = 15000 // longest a session can run
const STOP_GRACE_MS = 2000 // how long to wait after the user taps stop

/*
 * One-shot speech-to-text with the browser's Web Speech API.
 *
 *   const { supported, listening, interim, error, start, stop } =
 *     useSpeechRecognition({ onResult: (text) => ... })
 *
 * - start() begins listening. The browser stops on its own after a pause.
 * - interim is the live, not-yet-final text while listening.
 * - onResult(text) is called once with the final text when listening ends.
 * - error is a short, human-readable message, or null.
 * - Listening always ends within MAX_LISTEN_MS.
 */
export default function useSpeechRecognition({ onResult, lang } = {}) {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [error, setError] = useState(null)
  const recognitionRef = useRef(null)
  // Controls for the current session: { forceFinish, cancel }.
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
    recognition.continuous = false // stop after the speaker pauses
    recognition.interimResults = true // stream partial text for the UI
    recognition.maxAlternatives = 1

    let finalText = ''
    let partialText = ''
    let failed = false
    let finished = false

    // Runs once, whether the browser ended normally or the safety net fired.
    const finish = () => {
      if (finished) return
      finished = true
      clearTimeout(safetyTimer)
      recognitionRef.current = null
      setListening(false)
      setInterim('')
      const text = (finalText || partialText).trim()
      if (failed) return
      if (text) onResultRef.current?.(text)
      else setError(ERROR_MESSAGES['no-speech'])
    }

    // End now with whatever was heard, without waiting for the browser.
    const forceFinish = () => {
      finish()
      recognition.abort()
    }
    const safetyTimer = setTimeout(forceFinish, MAX_LISTEN_MS)

    sessionRef.current = {
      forceFinish,
      cancel: () => {
        finished = true
        clearTimeout(safetyTimer)
      },
    }

    recognition.onresult = (event) => {
      partialText = ''
      finalText = ''
      for (const result of event.results) {
        if (result.isFinal) finalText += result[0].transcript
        else partialText += result[0].transcript
      }
      setInterim(partialText || finalText)
    }

    recognition.onerror = (event) => {
      if (event.error === 'aborted') return
      failed = true
      setError(ERROR_MESSAGES[event.error] || FALLBACK_MESSAGE)
    }

    recognition.onend = finish

    setError(null)
    setInterim('')
    recognitionRef.current = recognition
    try {
      recognition.start()
      setListening(true)
    } catch {
      clearTimeout(safetyTimer)
      recognitionRef.current = null
      setError(FALLBACK_MESSAGE)
    }
  }, [lang])

  const stop = useCallback(() => {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    const session = sessionRef.current
    setTimeout(() => session?.forceFinish(), STOP_GRACE_MS)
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
