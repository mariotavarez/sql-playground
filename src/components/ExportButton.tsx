import { useCallback } from 'react'
import { Download } from 'lucide-react'
import { toCsv, downloadCsv } from '../utils/csvExport'

interface ExportButtonProps {
  columns: string[]
  rows: (string | number | null)[][]
}

export function ExportButton({ columns, rows }: ExportButtonProps) {
  const handleExport = useCallback(() => {
    const csv = toCsv(columns, rows)
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
    downloadCsv(`query-results-${timestamp}.csv`, csv)
  }, [columns, rows])

  return (
    <button
      onClick={handleExport}
      title="Export results as CSV"
      className="flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors"
      style={{
        color: 'var(--text-secondary)',
        background: 'transparent',
        border: '1px solid var(--border)',
        cursor: 'pointer',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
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
      <Download size={11} />
      CSV
    </button>
  )
}
