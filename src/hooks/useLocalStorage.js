import { useEffect, useState } from 'react'

// Like useState, but the value is saved to localStorage under `key`
// and read back on first render, so it survives a page refresh.
// `initialValue` (or a function returning it) is used when nothing is saved
// or the saved data can't be read.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch {
      // Bad JSON or storage unavailable: fall back to the initial value.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked: keep working in memory.
    }
  }, [key, value])

  return [value, setValue]
}
