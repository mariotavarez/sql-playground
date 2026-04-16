import { useRef, useCallback, useEffect } from 'react'
import { Play, WandSparkles } from 'lucide-react'
import type { UseHistoryReturn } from '../hooks/useHistory'
import { formatSQL } from '../utils/formatSQL'

interface QueryEditorProps {
  value: string
  onChange: (value: string) => void
  onRun: () => void
  isReady: boolean
  history: UseHistoryReturn
}

export function QueryEditor({ value, onChange, onRun, isReady, history }: QueryEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const lineCount = value.split('\n').length
  const lineNumbers = Array.from({ length: Math.max(lineCount, 1) }, (_, i) => i + 1)

  // Auto-focus on mount
  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      // Cmd+Enter or Ctrl+Enter to run
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        if (isReady) onRun()
        return
      }

      // Tab for indent
      if (e.key === 'Tab') {
        e.preventDefault()
        const ta = textareaRef.current
        if (!ta) return
        const start = ta.selectionStart
        const end = ta.selectionEnd
        const newVal = value.slice(0, start) + '  ' + value.slice(end)
        onChange(newVal)
        requestAnimationFrame(() => {
          ta.selectionStart = start + 2
          ta.selectionEnd = start + 2
        })
        return
      }

      // Up arrow for history navigation
      if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault()
        const prev = history.navigateHistory('up', value)
        if (prev !== null) onChange(prev)
        return
      }

      // Down arrow for history navigation
      if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault()
        const next = history.navigateHistory('down', value)
        if (next !== null) onChange(next)
        return
      }
    },
    [value, onChange, onRun, isReady, history],
  )

  const handleFormat = useCallback(() => {
    onChange(formatSQL(value))
  }, [value, onChange])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b shrink-0"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
      >
        <div className="flex items-center gap-2">
          <span
            style={{
              color: 'var(--red)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            SQL
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
            QUERY
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Format button */}
          <button
            onClick={handleFormat}
            title="Format SQL (uppercase keywords)"
            className="flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors"
            style={{
              color: 'var(--text-secondary)',
              background: 'transparent',
              border: '1px solid var(--border)',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
            }}
            onMouseOver={e => {
              ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)'
              ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--text-secondary)'
            }}
            onMouseOut={e => {
              ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'
              ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
            }}
          >
            <WandSparkles size={11} />
            Format
          </button>

          {/* Run button */}
          <button
            onClick={onRun}
            disabled={!isReady}
            title="Run query (Cmd+Enter)"
            className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold transition-all"
            style={{
              background: isReady ? 'var(--accent)' : 'var(--bg-elevated)',
              color: isReady ? '#0d1117' : 'var(--text-muted)',
              border: 'none',
              cursor: isReady ? 'pointer' : 'not-allowed',
              fontFamily: 'var(--font-mono)',
            }}
            onMouseOver={e => {
              if (isReady) {
                ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)'
              }
            }}
            onMouseOut={e => {
              if (isReady) {
                ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)'
              }
            }}
          >
            <Play size={11} fill="currentColor" />
            Run
          </button>
        </div>
      </div>

      {/* Keyboard hint */}
      <div
        className="px-3 py-1 text-xs shrink-0"
        style={{
          color: 'var(--text-muted)',
          borderBottom: '1px solid var(--border)',
          fontFamily: 'var(--font-mono)',
          background: 'var(--bg-panel)',
        }}
      >
        <kbd style={{ opacity: 0.7 }}>⌘+Enter</kbd>
        <span style={{ marginLeft: 4 }}>run</span>
        <span style={{ marginLeft: 12 }}>
          <kbd style={{ opacity: 0.7 }}>Ctrl+↑↓</kbd>
          <span style={{ marginLeft: 4 }}>history</span>
        </span>
      </div>

      {/* Editor area with line numbers */}
      <div
        className="relative flex flex-1 overflow-hidden editor-container"
        style={{
          border: '1px solid var(--border)',
          borderTop: 'none',
          background: 'var(--bg-panel)',
        }}
      >
        {/* Line numbers */}
        <div
          className="select-none shrink-0 py-3 pr-2 text-right overflow-hidden"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            lineHeight: '1.6',
            color: 'var(--text-muted)',
            background: 'var(--bg-elevated)',
            borderRight: '1px solid var(--border)',
            minWidth: '40px',
            paddingLeft: '8px',
          }}
          aria-hidden="true"
        >
          {lineNumbers.map(n => (
            <div key={n}>{n}</div>
          ))}
        </div>

        {/* Textarea */}
        <div className="flex-1 overflow-auto">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`SELECT * FROM products\nWHERE price < 50\nORDER BY price;`}
            spellCheck={false}
            className="h-full min-h-full p-3"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              lineHeight: '1.6',
              minHeight: '100%',
            }}
          />
        </div>
      </div>
    </div>
  )
}
