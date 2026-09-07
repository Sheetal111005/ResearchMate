import React from 'react';
import { BookOpen, FileCode, CheckCircle, Database } from 'lucide-react';

export default function ReaderInspector({ readerResult }) {
  if (!readerResult) {
    return (
      <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No reader scraping data available yet.
      </div>
    );
  }

  const charCount = readerResult.length;
  const wordCount = readerResult.split(/\s+/).length;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', color: '#c084fc', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={18} />
            <span>Reader Agent Extraction Payload</span>
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Deep text content extracted via BeautifulSoup HTTP scraper
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', background: 'rgba(168, 85, 247, 0.1)', padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
            {wordCount} Words Extracted
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', background: 'rgba(0, 240, 255, 0.1)', padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0, 240, 255, 0.2)' }}>
            {charCount} Characters
          </span>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#c084fc', marginBottom: '12px', fontWeight: '600' }}>
          <Database size={14} />
          <span>Extracted Clean Text Stream:</span>
        </div>

        <pre style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          color: '#e2e8f0',
          background: '#070a12',
          padding: '16px',
          borderRadius: 'var(--radius-sm)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          maxHeight: '450px',
          overflowY: 'auto',
          lineHeight: 1.6,
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {readerResult}
        </pre>
      </div>
    </div>
  );
}
