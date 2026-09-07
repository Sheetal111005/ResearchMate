import React from 'react';
import { Search, ExternalLink, Link2, FileText } from 'lucide-react';

export default function SearchInspector({ searchResult }) {
  if (!searchResult) {
    return (
      <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No search results gathered yet. Run a topic query to populate web findings.
      </div>
    );
  }

  // Parse items from searchResult text (e.g. Title, URL, Snippet)
  const items = [];
  const blocks = searchResult.split('-----').concat(searchResult.split('\n\n\n'));
  
  // Try regex or text parsing
  const titleMatches = [...searchResult.matchAll(/Title:\s*(.*?)(?=\nURL:|\nSnippet:|$)/gs)];
  const urlMatches = [...searchResult.matchAll(/URL:\s*(.*?)(?=\nSnippet:|\nTitle:|$)/gs)];
  const snippetMatches = [...searchResult.matchAll(/Snippet:\s*(.*?)(?=\nTitle:|\nURL:|\n-----|$)/gs)];

  if (titleMatches.length > 0) {
    titleMatches.forEach((m, idx) => {
      items.push({
        title: m[1]?.trim() || `Source #${idx + 1}`,
        url: urlMatches[idx]?.[1]?.trim() || 'https://google.com',
        snippet: snippetMatches[idx]?.[1]?.trim() || 'Search snippet excerpt extracted by agent.'
      });
    });
  } else {
    // Markdown link pattern parsing [title](url)
    const mdLinks = [...searchResult.matchAll(/\[(.*?)\]\((.*?)\)/g)];
    if (mdLinks.length > 0) {
      mdLinks.forEach((m) => {
        items.push({
          title: m[1],
          url: m[2],
          snippet: `Extracted search finding for ${m[1]}`
        });
      });
    } else {
      items.push({
        title: 'Raw Search Agent Response',
        url: '#',
        snippet: searchResult
      });
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Search size={18} />
            <span>Search Agent Discoveries</span>
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Raw live web results fetched via Tavily API search tool
          </p>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', background: 'rgba(0, 240, 255, 0.1)', padding: '4px 12px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0, 240, 255, 0.2)' }}>
          {items.length} Web Sources Retrieved
        </span>
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {items.map((item, index) => (
          <div key={index} className="glass-panel glass-panel-hover" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '8px' }}>
              <h4 style={{ fontSize: '1rem', color: '#ffffff', fontWeight: '700' }}>
                {item.title}
              </h4>
              {item.url && item.url !== '#' && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem',
                    color: '#00f0ff',
                    background: 'rgba(0, 240, 255, 0.1)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-sm)',
                    textDecoration: 'none',
                    border: '1px solid rgba(0, 240, 255, 0.2)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <span>Visit Link</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
              <Link2 size={12} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '500px' }}>
                {item.url}
              </span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
              {item.snippet}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
