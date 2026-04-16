import { Clock, Table2, AlertCircle } from 'lucide-react'
import type { QueryResult } from '../hooks/useSQLite'
import { ExportButton } from './ExportButton'

interface ResultsTableProps {
  result: QueryResult | { error: string } | null
  isLoading?: boolean
}

export function ResultsTable({ result, isLoading }: ResultsTableProps) {
  if (isLoading) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center gap-3"
        style={{ color: 'var(--text-muted)' }}
      >
        <div
          className="animate-spin rounded-full"
          style={{
            width: 24,
            height: 24,
            border: '2px solid var(--bg-elevated)',
            borderTop: '2px solid var(--accent)',
          }}
        />
        <span style={{ fontSize: '13px' }}>Running query…</span>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div
          className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
        >
          <Table2 size={13} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
            RESULTS
          </span>
        </div>
        <div
          className="flex-1 flex flex-col items-center justify-center gap-3 p-8 text-center"
          style={{ color: 'var(--text-muted)' }}
        >
          <Table2 size={40} style={{ opacity: 0.3 }} />
          <div>
            <p style={{ fontSize: '14px', marginBottom: 4, color: 'var(--text-secondary)' }}>
              No query run yet
            </p>
            <p style={{ fontSize: '12px' }}>
              Write a query in the editor and press{' '}
              <kbd
                style={{
                  fontFamily: 'var(--font-mono)',
                  background: 'var(--bg-elevated)',
                  padding: '1px 5px',
                  borderRadius: 3,
                  border: '1px solid var(--border)',
                }}
              >
                ⌘+Enter
              </kbd>{' '}
              to run it
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if ('error' in result) {
    return (
      <div className="flex flex-col h-full">
        <div
          className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
        >
          <Table2 size={13} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
            RESULTS
          </span>
        </div>
        <div className="p-4">
          <div
            className="flex items-start gap-3 rounded-md p-4"
            style={{
              background: 'rgba(255, 123, 114, 0.1)',
              border: '1px solid rgba(255, 123, 114, 0.3)',
            }}
          >
            <AlertCircle size={16} style={{ color: 'var(--red)', flexShrink: 0, marginTop: 1 }} />
            <div>
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--red)',
                  marginBottom: 4,
                }}
              >
                SQL Error
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {result.error}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header with stats */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b shrink-0 gap-4"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
      >
        <div className="flex items-center gap-2">
          <Table2 size={13} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
            RESULTS
          </span>
        </div>

        <div className="flex items-center gap-3">
          {result.rowCount > 0 && (
            <div className="flex items-center gap-1.5">
              <Clock size={11} style={{ color: 'var(--text-muted)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ color: 'var(--green)' }}>{result.rowCount}</span>{' '}
                {result.rowCount === 1 ? 'row' : 'rows'} in{' '}
                <span style={{ color: 'var(--accent)' }}>{result.executionMs}ms</span>
              </span>
            </div>
          )}

          {result.rowCount > 0 && (
            <ExportButton columns={result.columns} rows={result.rows} />
          )}
        </div>
      </div>

      {/* Table */}
      {result.rowCount === 0 ? (
        <div
          className="flex-1 flex items-center justify-center"
          style={{ color: 'var(--text-muted)', fontSize: '13px' }}
        >
          <div className="text-center">
            <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>No rows returned</p>
            <p style={{ fontSize: '11px' }}>Query executed in {result.executionMs}ms</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <table className="w-full border-collapse" style={{ fontFamily: 'var(--font-mono)' }}>
            <thead
              style={{
                background: 'var(--bg-elevated)',
                position: 'sticky',
                top: 0,
                zIndex: 10,
              }}
            >
              <tr>
                {result.columns.map((col, i) => (
                  <th
                    key={i}
                    style={{
                      padding: '8px 12px',
                      textAlign: 'left',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      borderBottom: '1px solid var(--border)',
                      borderRight: '1px solid var(--border-muted)',
                      whiteSpace: 'nowrap',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, ri) => (
                <tr
                  key={ri}
                  style={{
                    background: ri % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                  }}
                  onMouseOver={e => {
                    ;(e.currentTarget as HTMLTableRowElement).style.background =
                      'rgba(88, 166, 255, 0.05)'
                  }}
                  onMouseOut={e => {
                    ;(e.currentTarget as HTMLTableRowElement).style.background =
                      ri % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)'
                  }}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        borderBottom: '1px solid var(--border-muted)',
                        borderRight: '1px solid var(--border-muted)',
                        color: cell === null ? 'var(--text-muted)' : 'var(--text-primary)',
                        fontStyle: cell === null ? 'italic' : 'normal',
                        whiteSpace: 'nowrap',
                        maxWidth: '320px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {cell === null ? 'NULL' : String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
