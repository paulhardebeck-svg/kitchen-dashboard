// Turn the browser's final speech results into one segment per pause.
//
// Desktop Chrome sends each pause-separated chunk on its own:
//   ["milk", "eggs", "bread"]            -> ["milk", "eggs", "bread"]
// Android Chrome repeats everything said so far in each chunk:
//   ["milk", "milk eggs", "milk eggs bread"] -> ["milk", "eggs", "bread"]
// so when a chunk starts with what we already have, keep only the new words.
export function mergeFinalSegments(finals) {
  const segments = []
  for (const raw of finals) {
    const text = raw.trim()
    if (!text) continue
    const soFar = segments.join(' ').toLowerCase()
    const lower = text.toLowerCase()
    // A repeat only if it matches whole words: "cheese" then "cheesecake"
    // is two items, not "cheese" + "cake".
    const repeats = soFar && (lower === soFar || lower.startsWith(`${soFar} `))
    if (repeats) {
      const rest = text.slice(soFar.length).trim()
      if (rest) segments.push(rest)
    } else {
      segments.push(text)
    }
  }
  return segments
}
