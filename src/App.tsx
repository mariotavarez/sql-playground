import { useState, useCallback, useEffect } from 'react'
import { Database, Loader2, AlertCircle } from 'lucide-react'
import { SchemaEditor } from './components/SchemaEditor'
import { QueryEditor } from './components/QueryEditor'
import { ResultsTable } from './components/ResultsTable'
import { SamplePicker } from './components/SamplePicker'
import { ShareButton } from './components/ShareButton'
import { useSQLite } from './hooks/useSQLite'
import { useHistory } from './hooks/useHistory'
import { decodeShare } from './utils/urlShare'
import { SAMPLES, type Sample } from './data/samples'
import type { QueryResult } from './hooks/useSQLite'

const DEFAULT_SCHEMA = SAMPLES[0]!.schema
const DEFAULT_QUERY = SAMPLES[0]!.queries[0]!.sql

function loadFromHash(): { schema: string; query: string } | null {
  const hash = window.location.hash
  if (!hash || hash.length <= 1) return null
  return decodeShare(hash.slice(1))
}

export default function App() {
  const sqlite = useSQLite()
  const history = useHistory()

  const [schema, setSchema] = useState<string>(() => {
    const shared = loadFromHash()
    return shared?.schema ?? DEFAULT_SCHEMA
  })
  const [query, setQuery] = useState<string>(() => {
    const shared = loadFromHash()
    return shared?.query ?? DEFAULT_QUERY
  })
  const [result, setResult] = useState<QueryResult | { error: string } | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [activeSampleId, setActiveSampleId] = useState<string | null>(SAMPLES[0]?.id ?? null)
  const [activeQueryKey, setActiveQueryKey] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const runQuery = useCallback(() => {
    if (!sqlite.ready) return
    setIsRunning(true)
    // Use setTimeout to allow React to re-render loading state
    setTimeout(() => {
      const res = sqlite.execute(schema, query)
      setResult(res)
      setIsRunning(false)
      history.addToHistory(query)
    }, 0)
  }, [sqlite, schema, query, history])

  const handleSelectSample = useCallback((sample: Sample) => {
    setActiveSampleId(sample.id)
    setSchema(sample.schema)
    setQuery(sample.queries[0]?.sql ?? '')
    setResult(null)
    setActiveQueryKey(`${sample.id}-0`)
  }, [])

  const handleSelectQuery = useCallback(
    (sql: string) => {
      setQuery(sql)
      const sample = SAMPLES.find(s => s.id === activeSampleId)
      if (sample) {
        const idx = sample.queries.findIndex(q => q.sql === sql)
        setActiveQueryKey(idx >= 0 ? `${activeSampleId}-${idx}` : null)
      }
    },
    [activeSampleId],
  )

  // Run query on Cmd+Enter from anywhere (handled in QueryEditor)
  // Auto-run on initial load if shared URL
  useEffect(() => {
    const shared = loadFromHash()
    if (shared && sqlite.ready) {
      runQuery()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sqlite.ready])

  return (
    <div
      className="flex flex-col"
      style={{
        height: '100vh',
        background: 'var(--bg-base)',
        overflow: 'hidden',
      }}
    >
      {/* Top bar */}
      <header
        className="flex items-center justify-between px-4 shrink-0"
        style={{
          height: 44,
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-panel)',
        }}
      >
        <div className="flex items-center gap-2">
          {/* Sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(v => !v)}
            title="Toggle sample datasets"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 6px',
              borderRadius: 4,
              color: 'var(--text-secondary)',
              marginRight: 4,
            }}
            onMouseOver={e =>
              ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)')
            }
            onMouseOut={e =>
              ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)')
            }
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <rect x="0" y="2" width="14" height="1.5" rx="0.75" />
              <rect x="0" y="6.25" width="14" height="1.5" rx="0.75" />
              <rect x="0" y="10.5" width="14" height="1.5" rx="0.75" />
            </svg>
          </button>

          <Database size={16} style={{ color: 'var(--accent)' }} />
          <span
            style={{
              fontWeight: 700,
              fontSize: '14px',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.01em',
            }}
          >
            sql-playground
          </span>
          <span
            style={{
              fontSize: '11px',
              color: 'var(--text-muted)',
              marginLeft: 2,
              fontFamily: 'var(--font-mono)',
            }}
          >
            powered by SQLite WASM
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* SQLite status */}
          {!sqlite.ready && !sqlite.error && (
            <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
              <Loader2
                size={12}
                className="animate-spin"
                style={{ color: 'var(--accent)' }}
              />
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                Loading SQLite…
              </span>
            </div>
          )}
          {sqlite.error && (
            <div
              className="flex items-center gap-1.5"
              style={{ color: 'var(--red)', fontSize: '11px' }}
            >
              <AlertCircle size={12} />
              {sqlite.error}
            </div>
          )}
          {sqlite.ready && (
            <div className="flex items-center gap-1.5">
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--green)',
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                SQLite ready
              </span>
            </div>
          )}

          <ShareButton schema={schema} query={query} />
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <div
            className="shrink-0 overflow-hidden flex flex-col"
            style={{
              width: 200,
              borderRight: '1px solid var(--border)',
              background: 'var(--bg-panel)',
            }}
          >
            <SamplePicker
              activeSampleId={activeSampleId}
              onSelectSample={handleSelectSample}
              onSelectQuery={handleSelectQuery}
              activeSampleIdForQuery={activeQueryKey}
            />
          </div>
        )}

        {/* Left: Editors */}
        <div
          className="flex flex-col overflow-hidden"
          style={{ flex: '0 0 420px', borderRight: '1px solid var(--border)' }}
        >
          {/* Schema editor (top half) */}
          <div
            className="flex flex-col overflow-hidden"
            style={{ flex: '0 0 45%', borderBottom: '1px solid var(--border)' }}
          >
            <SchemaEditor value={schema} onChange={setSchema} />
          </div>

          {/* Query editor (bottom) */}
          <div className="flex flex-col overflow-hidden" style={{ flex: 1 }}>
            <QueryEditor
              value={query}
              onChange={setQuery}
              onRun={runQuery}
              isReady={sqlite.ready}
              history={history}
            />
          </div>
        </div>

        {/* Right: Results */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ background: 'var(--bg-panel)' }}
        >
          <ResultsTable result={result} isLoading={isRunning} />
        </div>
      </div>
    </div>
  )
}
