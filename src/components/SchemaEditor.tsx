import { useRef, useCallback } from 'react'
import { Database } from 'lucide-react'

interface SchemaEditorProps {
  value: string
  onChange: (value: string) => void
}

export function SchemaEditor({ value, onChange }: SchemaEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const lineCount = value.split('\n').length
  const lineNumbers = Array.from({ length: Math.max(lineCount, 1) }, (_, i) => i + 1)

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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
      }
    },
    [value, onChange],
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
      >
        <Database size={13} style={{ color: 'var(--text-secondary)' }} />
        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 }}>
          SCHEMA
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
            placeholder={`CREATE TABLE products (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  price REAL\n);`}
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
