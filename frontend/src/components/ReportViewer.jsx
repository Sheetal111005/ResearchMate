import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  FileText,
  ShieldCheck,
  Search,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Check,
  Printer,
  Link,
  Layers
} from 'lucide-react';
import CriticScorecard from './CriticScorecard';
import SearchInspector from './SearchInspector';
import ReaderInspector from './ReaderInspector';
import AgentGraphView from './AgentGraphView';

export default function ReportViewer({ researchData, activeTopic }) {
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showScrapedContent, setShowScrapedContent] = useState(false);
  const [showGraphView, setShowGraphView] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!researchData) return null;

  const { report, feedback, search_result, reader_result } = researchData;

  const handleCopy = () => {
    if (!report) return;
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    if (!report) return;
    const blob = new Blob([report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(activeTopic || 'research-report').replace(/\s+/g, '_').toLowerCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto 80px auto', padding: '0 24px' }}>
      
      {/* 1. COLLAPSIBLE ACCORDION: RAW SEARCH RESULTS */}
      <div className="glass-panel" style={{ marginBottom: '16px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        <button
          onClick={() => setShowSearchResults(!showSearchResults)}
          style={{
            width: '100%',
            padding: '18px 24px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-main)',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-heading)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Search size={18} color="#ff5500" />
            <span>Search Results (raw)</span>
          </div>
          {showSearchResults ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
        </button>

        {showSearchResults && (
          <div style={{ padding: '0 24px 24px 24px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div style={{ marginTop: '16px' }}>
              <SearchInspector searchResult={search_result} />
            </div>
          </div>
        )}
      </div>

      {/* 2. COLLAPSIBLE ACCORDION: SCRAPED CONTENT (RAW) - Matching reference screenshot */}
      <div className="glass-panel" style={{ marginBottom: '32px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        <button
          onClick={() => setShowScrapedContent(!showScrapedContent)}
          style={{
            width: '100%',
            padding: '18px 24px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-main)',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-heading)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={18} color="#ff5500" />
            <span>Scraped Content (raw)</span>
          </div>
          {showScrapedContent ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
        </button>

        {showScrapedContent && (
          <div style={{ padding: '0 24px 24px 24px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div style={{ marginTop: '16px' }}>
              <ReaderInspector readerResult={reader_result} />
            </div>
          </div>
        )}
      </div>

      {/* 3. FINAL RESEARCH REPORT CONTAINER - Matching reference screenshot */}
      <div className="glass-panel" style={{
        padding: '36px 40px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '40px',
        position: 'relative'
      }}>
        {/* Header Tag matching reference image */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          paddingBottom: '16px'
        }}>
          <div style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: '700',
            color: '#ff5500',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <FileText size={14} />
            <span>FINAL RESEARCH REPORT</span>
          </div>

          {/* Action Toolbar Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={handleCopy}
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              title="Copy markdown text"
            >
              {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownloadMarkdown}
              className="btn-orange"
              style={{ padding: '6px 14px', fontSize: '0.78rem', width: 'auto' }}
              title="Export as .md file"
            >
              <Download size={14} />
              <span>Export .md</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              title="Print report"
            >
              <Printer size={14} />
            </button>
          </div>
        </div>

        {/* Title with link icon matching screenshot: "Research Report: Quantum Computing Breakthroughs in 2025 🔗" */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '24px' }}>
          <h1 style={{
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#ffffff',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            margin: 0
          }}>
            Research Report: {activeTopic || 'Quantum Computing Breakthroughs in 2025'}
          </h1>
          <button
            onClick={handleCopyLink}
            style={{
              background: 'none',
              border: 'none',
              color: copiedLink ? '#10b981' : 'var(--text-dim)',
              cursor: 'pointer',
              padding: '4px'
            }}
            title="Copy reference link"
          >
            {copiedLink ? <Check size={18} /> : <Link size={18} />}
          </button>
        </div>

        {/* Formatted Markdown Body */}
        <div className="markdown-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {report || '*Generating report content...*'}
          </ReactMarkdown>
        </div>
      </div>

      {/* 4. CRITIC EVALUATION & AUDIT SECTION */}
      <div className="glass-panel" style={{ padding: '32px 36px', borderRadius: 'var(--radius-md)', marginBottom: '32px' }}>
        <div style={{
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: '700',
          color: '#ff5500',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <ShieldCheck size={14} />
          <span>CRITIC EVALUATION & QUALITY AUDIT</span>
        </div>

        <CriticScorecard feedback={feedback} />
      </div>

      {/* 5. AGENT NETWORK TOPOLOGY MAP (COLLAPSIBLE) */}
      <div className="glass-panel" style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        <button
          onClick={() => setShowGraphView(!showGraphView)}
          style={{
            width: '100%',
            padding: '18px 24px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-main)',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-heading)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Layers size={18} color="#ff5500" />
            <span>Agent Interaction Topology Graph</span>
          </div>
          {showGraphView ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
        </button>

        {showGraphView && (
          <div style={{ padding: '0 24px 24px 24px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div style={{ marginTop: '16px' }}>
              <AgentGraphView
                topic={activeTopic}
                searchResult={search_result}
                readerResult={reader_result}
                report={report}
                feedback={feedback}
              />
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
