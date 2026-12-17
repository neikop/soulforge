import type { createProgressStore } from 'storage/progressStore'

import { toaster } from 'components/ui'
import { useSyncExternalStore } from 'react'

export function useStoredProgress<Value>(store: ReturnType<typeof createProgressStore<Value>>, label: string) {
  const value = useSyncExternalStore(store.subscribe, store.getSnapshot)

  function update(change: (previous: Value) => Value) {
    if (!store.update(change)) {
      toaster.create({
        id: store.key,
        type: 'warning',
        title: `This browser cannot save ${label}.`,
        description: 'Unsaved changes will be lost when you reload or close this tab.',
      })
    }
  }

  return [value, update] as const
}
