import { useState, useEffect, useCallback, useRef } from 'react'
import type { Database, SqlJsStatic } from 'sql.js'

export interface QueryResult {
  columns: string[]
  rows: (string | number | null)[][]
  rowCount: number
  executionMs: number
}

export interface SQLiteState {
  ready: boolean
  error: string | null
  execute: (schema: string, query: string) => QueryResult | { error: string }
}

export function useSQLite(): SQLiteState {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const sqlRef = useRef<SqlJsStatic | null>(null)

  useEffect(() => {
    let cancelled = false

    async function init() {
      try {
        const initSqlJs = (await import('sql.js')).default
        const SQL = await initSqlJs({
          locateFile: (file: string) =>
            `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`,
        })
        if (!cancelled) {
          sqlRef.current = SQL
          setReady(true)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load SQLite')
        }
      }
    }

    void init()
    return () => {
      cancelled = true
    }
  }, [])

  const execute = useCallback(
    (schema: string, query: string): QueryResult | { error: string } => {
      const SQL = sqlRef.current
      if (!SQL) return { error: 'SQLite not ready' }

      let db: Database | null = null
      try {
        db = new SQL.Database()

        // Run schema first
        if (schema.trim()) {
          db.run(schema)
        }

        // Run query and measure time
        const start = performance.now()
        const results = db.exec(query)
        const executionMs = Math.round((performance.now() - start) * 10) / 10

        if (!results.length) {
          return { columns: [], rows: [], rowCount: 0, executionMs }
        }

        const { columns, values } = results[0]!
        return {
          columns,
          rows: values as (string | number | null)[][],
          rowCount: values.length,
          executionMs,
        }
      } catch (err) {
        return { error: err instanceof Error ? err.message : String(err) }
      } finally {
        db?.close()
      }
    },
    [],
  )

  return { ready, error, execute }
}
