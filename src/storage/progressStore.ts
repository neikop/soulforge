export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function parseStoredRecord(raw: null | string): Record<string, unknown> {
  if (!raw) return {}
  try {
    const parsed: unknown = JSON.parse(raw)
    return isRecord(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

// One instance per key keeps unsaved edits available across route changes.
export function createProgressStore<Value>(key: string, parse: (raw: null | string) => Value) {
  const listeners = new Set<() => void>()
  let snapshot = parse(null)
  let lastRaw: null | string = null
  let hasUnsavedChanges = false

  function refresh() {
    let raw: null | string
    try {
      raw = localStorage.getItem(key)
    } catch {
      return false
    }
    // Retry failed saves only when they cannot overwrite a newer version.
    if (hasUnsavedChanges) return raw === lastRaw
    if (raw !== lastRaw) {
      snapshot = parse(raw)
      lastRaw = raw
    }
    return true
  }

  function getSnapshot() {
    refresh()
    return snapshot
  }

  function subscribe(listener: () => void) {
    function handleStorage(event: StorageEvent) {
      if (event.key === key || event.key === null) listener()
    }
    listeners.add(listener)
    window.addEventListener('storage', handleStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', handleStorage)
    }
  }

  function update(change: (previous: Value) => Value) {
    // Re-read so sequential edits from other tabs are included in this change.
    const canSave = refresh()
    const next = change(snapshot)
    if (Object.is(next, snapshot)) return !hasUnsavedChanges
    snapshot = next
    hasUnsavedChanges = true
    if (canSave) {
      const raw = JSON.stringify(next)
      try {
        localStorage.setItem(key, raw)
        lastRaw = raw
        hasUnsavedChanges = false
      } catch {
        // The caller warns the user. Keep the in-memory version authoritative.
      }
    }
    listeners.forEach((listener) => listener())
    return !hasUnsavedChanges
  }

  return { getSnapshot, key, subscribe, update }
}
