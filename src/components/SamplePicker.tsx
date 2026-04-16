import { BookOpen, ChevronRight } from 'lucide-react'
import { SAMPLES, type Sample } from '../data/samples'

interface SamplePickerProps {
  activeSampleId: string | null
  onSelectSample: (sample: Sample) => void
  onSelectQuery: (sql: string) => void
  activeSampleIdForQuery: string | null
}

export function SamplePicker({
  activeSampleId,
  onSelectSample,
  onSelectQuery,
  activeSampleIdForQuery,
}: SamplePickerProps) {
  const activeSample = SAMPLES.find(s => s.id === activeSampleId) ?? null

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
      >
        <BookOpen size={13} style={{ color: 'var(--text-secondary)' }} />
        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
          SAMPLES
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {/* Dataset list */}
        <div className="mb-3">
          {SAMPLES.map(sample => (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className="w-full text-left flex items-center justify-between px-3 py-2 rounded-md mb-1 transition-all"
              style={{
                background:
                  activeSampleId === sample.id
                    ? 'rgba(88, 166, 255, 0.12)'
                    : 'transparent',
                border:
                  activeSampleId === sample.id
                    ? '1px solid rgba(88, 166, 255, 0.3)'
                    : '1px solid transparent',
                cursor: 'pointer',
              }}
              onMouseOver={e => {
                if (activeSampleId !== sample.id) {
                  ;(e.currentTarget as HTMLButtonElement).style.background =
                    'rgba(255,255,255,0.04)'
                }
              }}
              onMouseOut={e => {
                if (activeSampleId !== sample.id) {
                  ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                }
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color:
                      activeSampleId === sample.id ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  {sample.label}
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    marginTop: 1,
                  }}
                >
                  {sample.description}
                </div>
              </div>
              {activeSampleId === sample.id && (
                <ChevronRight size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              )}
            </button>
          ))}
        </div>

        {/* Example queries for active sample */}
        {activeSample && (
          <div>
            <div
              style={{
                fontSize: '10px',
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '4px 8px',
                marginBottom: 4,
              }}
            >
              Example Queries
            </div>
            {activeSample.queries.map((q, i) => (
              <button
                key={i}
                onClick={() => onSelectQuery(q.sql)}
                className="w-full text-left px-3 py-2 rounded-md mb-1 transition-all"
                style={{
                  background:
                    activeSampleIdForQuery === `${activeSample.id}-${i}`
                      ? 'rgba(88, 166, 255, 0.08)'
                      : 'transparent',
                  border: '1px solid transparent',
                  cursor: 'pointer',
                }}
                onMouseOver={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.background =
                    'rgba(255,255,255,0.04)'
                  ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
                }}
                onMouseOut={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                  ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'transparent'
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-primary)',
                    marginBottom: 2,
                  }}
                >
                  {q.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {q.sql.split('\n')[0]}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
