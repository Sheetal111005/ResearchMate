import React, { useState } from 'react';
import { Zap, CheckCircle2, Loader2, Terminal } from 'lucide-react';

const PRESET_TOPICS = [
  "LLM agents 2025",
  "CRISPR gene editing",
  "Fusion energy progress"
];

const STAGES = [
  { id: 'search', num: '01', name: 'Search Agent', desc: 'Gathers recent web information' },
  { id: 'reader', num: '02', name: 'Reader Agent', desc: 'Scrapes & extracts deep content' },
  { id: 'writer', num: '03', name: 'Writer Chain', desc: 'Drafts the full research report' },
  { id: 'critic', num: '04', name: 'Critic Chain', desc: 'Reviews & scores the report' }
];

export default function ResearchStudio({ onStartResearch, isRunning, currentStage, stageStatuses, logs }) {
  const [topic, setTopic] = useState('Quantum computing breakthroughs in 2025');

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
    <div style={{ maxWidth: '1240px', margin: '40px auto 20px auto', padding: '0 24px' }}>
      
      {/* 2-Column Split Grid matching reference screenshot */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'start'
      }}>

        {/* LEFT COLUMN: TOPIC INPUT STUDIO */}
        <div>
          <form onSubmit={handleSubmit}>
            {/* Field Label */}
            <div style={{
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: '700',
              color: '#ff5500',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}>
              RESEARCH TOPIC
            </div>

            {/* Input Box */}
            <div style={{
              position: 'relative',
              background: 'var(--bg-input)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 'var(--radius-md)',
              padding: '16px 20px',
              marginBottom: '16px',
              transition: 'var(--transition)'
            }}>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter research topic..."
                disabled={isRunning}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#ffffff',
                  fontSize: '1.05rem',
                  fontFamily: 'var(--font-body)'
                }}
              />
              <span style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.75rem',
                color: 'var(--text-dim)',
                pointerEvents: 'none'
              }}>
                Press Enter to apply
              </span>
            </div>

            {/* Orange Run Button */}
            <button
              type="submit"
              disabled={!topic.trim() || isRunning}
              className="btn-orange"
              style={{ marginBottom: '32px' }}
            >
              {isRunning ? (
                <>
                  <Loader2 size={20} className="spin-slow" />
                  <span>Pipeline Executing...</span>
                </>
              ) : (
                <>
                  <Zap size={18} fill="#ffffff" />
                  <span>Run Research Pipeline</span>
                </>
              )}
            </button>
          </form>

          {/* TRY -> Presets */}
          <div>
            <div style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-dim)',
              fontWeight: '600',
              letterSpacing: '0.08em',
              marginBottom: '12px'
            }}>
              TRY →
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {PRESET_TOPICS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetClick(preset)}
                  disabled={isRunning}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'var(--text-muted)',
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.85rem',
                    cursor: isRunning ? 'not-allowed' : 'pointer',
                    transition: 'var(--transition)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.5)';
                    e.currentTarget.style.color = '#ff5500';
                    e.currentTarget.style.background = 'rgba(255, 85, 0, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Live Log Console stream when active */}
          {logs.length > 0 && (
            <div style={{
              marginTop: '32px',
              background: '#040508',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 18px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              maxHeight: '160px',
              overflowY: 'auto'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff5500', fontSize: '0.7rem', fontWeight: '700', marginBottom: '8px' }}>
                <Terminal size={12} />
                <span>REAL-TIME AGENT LOG STREAM</span>
              </div>
              {logs.map((log, index) => (
                <div key={index} style={{
                  color: log.includes('error') ? '#f43f5e' : log.includes('completed') || log.includes('✓') ? '#10b981' : '#ff7722',
                  marginBottom: '4px',
                  lineHeight: 1.5
                }}>
                  {log}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: PIPELINE AGENT CARDS */}
        <div>
          <h2 style={{
            fontSize: '1.75rem',
            color: '#ffffff',
            fontWeight: '700',
            marginBottom: '20px',
            letterSpacing: '-0.02em'
          }}>
            Pipeline
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {STAGES.map((stage) => {
              const status = stageStatuses[stage.id] || 'idle';
              const isCurrent = currentStage === stage.id;
              const isCompleted = status === 'completed';

              return (
                <div
                  key={stage.id}
                  style={{
                    background: isCurrent
                      ? 'rgba(28, 20, 16, 0.95)'
                      : isCompleted
                      ? 'rgba(18, 22, 26, 0.85)'
                      : 'rgba(18, 20, 28, 0.65)',
                    border: isCurrent
                      ? '1px solid #ff5500'
                      : isCompleted
                      ? '1px solid rgba(16, 185, 129, 0.4)'
                      : '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px 24px',
                    transition: 'var(--transition)',
                    boxShadow: isCurrent ? '0 0 25px rgba(255, 85, 0, 0.25)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <span style={{
                        fontSize: '0.9rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: '700',
                        color: isCurrent ? '#ff5500' : isCompleted ? '#10b981' : '#ff5500'
                      }}>
                        {stage.num}
                      </span>
                      <h4 style={{
                        fontSize: '1.05rem',
                        fontWeight: '700',
                        color: isCurrent ? '#ffffff' : isCompleted ? '#ffffff' : 'var(--text-main)'
                      }}>
                        {stage.name}
                      </h4>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                      {stage.desc}
                    </p>
                  </div>

                  {/* Status Indicator Pill */}
                  <div>
                    {status === 'running' && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#ff5500',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: '700',
                        background: 'rgba(255, 85, 0, 0.12)',
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(255, 85, 0, 0.3)'
                      }}>
                        <Loader2 size={13} className="spin-slow" />
                        <span>RUNNING</span>
                      </div>
                    )}
                    {status === 'completed' && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#10b981',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: '700',
                        background: 'rgba(16, 185, 129, 0.12)',
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(16, 185, 129, 0.3)'
                      }}>
                        <CheckCircle2 size={13} />
                        <span>DONE</span>
                      </div>
                    )}
                    {status === 'idle' && (
                      <span style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-dim)',
                        fontWeight: '600',
                        letterSpacing: '0.05em'
                      }}>
                        WAITING
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
