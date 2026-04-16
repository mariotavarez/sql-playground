import { useState, useCallback, useEffect, useRef } from 'react'

const STORAGE_KEY = 'sql-playground-history'
const MAX_HISTORY = 10

export interface UseHistoryReturn {
  history: string[]
  addToHistory: (query: string) => void
  historyIndex: number
  navigateHistory: (direction: 'up' | 'down', current: string) => string | null
  clearHistory: () => void
}

export function useHistory(): UseHistoryReturn {
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? (JSON.parse(stored) as string[]) : []
    } catch {
      return []
    }
  })
  const [historyIndex, setHistoryIndex] = useState(-1)
  const savedQueryRef = useRef<string>('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    } catch {
      // Ignore storage errors
    }
  }, [history])

  const addToHistory = useCallback((query: string) => {
    const trimmed = query.trim()
    if (!trimmed) return
    setHistory(prev => {
      const filtered = prev.filter(q => q !== trimmed)
      return [trimmed, ...filtered].slice(0, MAX_HISTORY)
    })
    setHistoryIndex(-1)
  }, [])

  const getHistoryValue = useCallback(
    (direction: 'up' | 'down', current: string): string | null => {
      if (!history.length) return null

      let newIndex: number
      if (direction === 'up') {
        if (historyIndex === -1) {
          savedQueryRef.current = current
        }
        newIndex = Math.min(historyIndex + 1, history.length - 1)
      } else {
        newIndex = Math.max(historyIndex - 1, -1)
      }

      setHistoryIndex(newIndex)

      if (newIndex === -1) return savedQueryRef.current
      return history[newIndex] ?? null
    },
    [history, historyIndex],
  )

  const clearHistory = useCallback(() => {
    setHistory([])
    setHistoryIndex(-1)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore
    }
  }, [])

  return {
    history,
    addToHistory,
    historyIndex,
    navigateHistory: getHistoryValue,
    clearHistory,
  }
}
