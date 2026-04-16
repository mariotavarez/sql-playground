import { useState, useCallback } from 'react'
import { Share2, Check } from 'lucide-react'
import { getShareUrl } from '../utils/urlShare'

interface ShareButtonProps {
  schema: string
  query: string
}

export function ShareButton({ schema, query }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = useCallback(async () => {
    const url = getShareUrl(schema, query)
    try {
      await navigator.clipboard.writeText(url)
      window.history.replaceState(null, '', url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: select the URL in prompt
      window.prompt('Share this URL:', url)
    }
  }, [schema, query])

  return (
    <button
      onClick={() => void handleShare()}
      title="Share link (copies URL with schema+query encoded in hash)"
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-all"
      style={{
        background: copied ? 'rgba(63, 185, 80, 0.1)' : 'transparent',
        border: `1px solid ${copied ? 'rgba(63, 185, 80, 0.4)' : 'var(--border)'}`,
        color: copied ? 'var(--green)' : 'var(--text-secondary)',
        cursor: 'pointer',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
      }}
      onMouseOver={e => {
        if (!copied) {
          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)'
          ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--text-secondary)'
        }
      }}
      onMouseOut={e => {
        if (!copied) {
          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'
          ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
        }
      }}
    >
      {copied ? <Check size={11} /> : <Share2 size={11} />}
      {copied ? 'Copied!' : 'Share'}
    </button>
  )
}
