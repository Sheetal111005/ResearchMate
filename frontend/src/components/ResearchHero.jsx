import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, ShieldCheck, Globe, BookOpen, PenTool, CheckCircle } from 'lucide-react';

const PRESET_TOPICS = [
  "Autonomous AI Agent Swarms 2026",
  "Quantum Computing Benchmarks & Hardware Progress",
  "Solid State Battery Commercialization Roadmap",
  "CRISPR Gene Editing Clinical Trial Results",
  "Web3 Decentralized Identity & Zero Knowledge Proofs"
];

export default function ResearchHero({ onStartResearch, isRunning }) {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim() || isRunning) return;
    onStartResearch(topic.trim());
  };

  const handlePresetClick = (preset) => {
    setTopic(preset);
    if (!isRunning) {
      onStartResearch(preset);
    }
  };

  return (
    <section style={{
      maxWidth: '1000px',
      margin: '40px auto 20px auto',
      padding: '0 20px',
      textAlign: 'center'
    }}>
      {/* Hero Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 16px',
        borderRadius: 'var(--radius-full)',
        background: 'rgba(0, 240, 255, 0.08)',
        border: '1px solid rgba(0, 240, 255, 0.25)',
        color: '#00f0ff',
        fontSize: '0.85rem',
        fontWeight: '600',
        marginBottom: '20px'
      }}>
        <Sparkles size={16} />
        <span>Autonomous Multi-Agent AI Pipeline</span>
      </div>

      {/* Main Title */}
      <h1 style={{
        fontSize: '3rem',
        lineHeight: 1.15,
        fontWeight: '800',
        marginBottom: '16px'
      }}>
        Synthesize Web Intelligence with <br />
        <span className="gradient-text">Coordinated Multi-AI Agents</span>
      </h1>

      <p style={{
        fontSize: '1.1rem',
        color: 'var(--text-muted)',
        maxWidth: '720px',
        margin: '0 auto 32px auto'
      }}>
        Launch a swarm of specialized agents: <strong>Search Agent</strong> queries live web sources, <strong>Reader Agent</strong> scrapes deep documentation, <strong>Writer Chain</strong> generates structured reports, and <strong>Critic Chain</strong> audits accuracy.
      </p>

      {/* Search Input Box */}
      <form onSubmit={handleSubmit} style={{
        position: 'relative',
        maxWidth: '800px',
        margin: '0 auto 24px auto'
      }}>
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 240, 255, 0.3)',
          borderRadius: 'var(--radius-lg)',
          padding: '8px 12px 8px 20px',
          boxShadow: '0 12px 40px -10px rgba(0, 240, 255, 0.2)'
        }}>
          <Search size={22} color="var(--primary)" style={{ marginRight: '12px', flexShrink: 0 }} />
          
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter any research topic (e.g. Next-Gen Fusion Energy Breakthroughs)..."
            disabled={isRunning}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#ffffff',
              fontSize: '1.1rem',
              fontFamily: 'var(--font-body)'
            }}
          />

          <button
            type="submit"
            disabled={!topic.trim() || isRunning}
            className="btn-primary"
            style={{
              opacity: (!topic.trim() || isRunning) ? 0.5 : 1,
              cursor: (!topic.trim() || isRunning) ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
              borderRadius: 'var(--radius-md)',
              padding: '12px 24px'
            }}
          >
            {isRunning ? (
              <>
                <span className="spin-slow">⚙️</span>
                <span>Swarm Active...</span>
              </>
            ) : (
              <>
                <span>Launch Pipeline</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Preset Suggestion Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: '600', marginRight: '4px' }}>
          Trending Topics:
        </span>
        {PRESET_TOPICS.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handlePresetClick(preset)}
            disabled={isRunning}
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: 'var(--text-muted)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              cursor: isRunning ? 'not-allowed' : 'pointer',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.4)';
              e.currentTarget.style.color = '#00f0ff';
              e.currentTarget.style.background = 'rgba(0, 240, 255, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.color = 'var(--text-muted)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
            }}
          >
            ⚡ {preset}
          </button>
        ))}
      </div>

      {/* Pipeline Feature Badges */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginTop: '40px',
        textAlign: 'left'
      }}>
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: 'var(--radius-sm)', color: '#00f0ff' }}>
            <Globe size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>Tavily Search Agent</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Real-time web discovery</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: 'var(--radius-sm)', color: '#c084fc' }}>
            <BookOpen size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>BS4 Web Reader</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Deep content extraction</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: 'var(--radius-sm)', color: '#60a5fa' }}>
            <PenTool size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>LangChain Writer</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Structured report synthesis</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-sm)', color: '#34d399' }}>
            <ShieldCheck size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>Critic Auditor</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Quality & fact verification</div>
          </div>
        </div>
      </div>
    </section>
  );
}
