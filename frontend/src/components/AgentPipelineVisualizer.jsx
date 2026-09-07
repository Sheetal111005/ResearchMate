import React from 'react';
import { Search, BookOpen, PenTool, ShieldCheck, CheckCircle2, Loader2, ChevronRight, Terminal } from 'lucide-react';

const STAGES = [
  { id: 'search', name: 'Search Agent', role: 'Query & Web Discovery', icon: Search, color: '#00f0ff' },
  { id: 'reader', name: 'Reader Agent', role: 'URL Scraping & Extraction', icon: BookOpen, color: '#a855f7' },
  { id: 'writer', name: 'Writer Chain', role: 'Report Synthesis & Drafting', icon: PenTool, color: '#3b82f6' },
  { id: 'critic', name: 'Critic Chain', role: 'Quality Audit & Evaluation', icon: ShieldCheck, color: '#10b981' }
];

export default function AgentPipelineVisualizer({ currentStage, stageStatuses, logs, activeTopic }) {
  return (
    <div style={{ maxWidth: '1100px', margin: '30px auto', padding: '0 20px' }}>
      <div className="glass-panel" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span>Multi-Agent Swarm Pipeline</span>
              {activeTopic && (
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'rgba(0, 240, 255, 0.1)', padding: '2px 10px', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0, 240, 255, 0.2)' }}>
                  Topic: "{activeTopic}"
                </span>
              )}
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Real-time sequential agent execution status & inter-agent payload relay
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
            <Terminal size={14} />
            <span>Active Swarm Protocol</span>
          </div>
        </div>

        {/* Pipeline Nodes Flow */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          position: 'relative',
          marginBottom: '24px'
        }}>
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const status = stageStatuses[stage.id] || 'idle';
            const isCurrent = currentStage === stage.id;
            const isCompleted = status === 'completed';

            return (
              <div
                key={stage.id}
                style={{
                  background: isCurrent
                    ? 'rgba(15, 23, 42, 0.95)'
                    : isCompleted
                    ? 'rgba(15, 23, 42, 0.6)'
                    : 'rgba(15, 23, 42, 0.3)',
                  border: isCurrent
                    ? `1px solid ${stage.color}`
                    : isCompleted
                    ? '1px solid rgba(16, 185, 129, 0.4)'
                    : 'var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  position: 'relative',
                  transition: 'var(--transition)',
                  boxShadow: isCurrent ? `0 0 20px ${stage.color}33` : 'none'
                }}
              >
                {/* Connector Arrow */}
                {idx < 3 && (
                  <div style={{
                    position: 'absolute',
                    right: '-14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    color: isCompleted ? '#10b981' : 'var(--text-dim)',
                    background: '#070a12',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                    border: 'var(--glass-border)'
                  }}>
                    <ChevronRight size={14} />
                  </div>
                )}

                {/* Node Icon & Status */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: isCurrent ? `${stage.color}22` : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${isCurrent ? stage.color : 'rgba(255, 255, 255, 0.1)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isCurrent ? stage.color : 'var(--text-muted)'
                  }} className={isCurrent ? 'pulsing-active' : ''}>
                    <Icon size={18} />
                  </div>

                  {/* Status Indicator */}
                  {status === 'running' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: stage.color, fontSize: '0.75rem', fontWeight: '600' }}>
                      <Loader2 size={14} className="spin-slow" />
                      <span>Running</span>
                    </div>
                  )}
                  {status === 'completed' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', fontSize: '0.75rem', fontWeight: '600' }}>
                      <CheckCircle2 size={14} />
                      <span>Done</span>
                    </div>
                  )}
                  {status === 'idle' && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Standby</span>
                  )}
                </div>

                {/* Stage Info */}
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: isCurrent ? '#ffffff' : 'var(--text-main)', marginBottom: '4px' }}>
                  {stage.name}
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {stage.role}
                </p>

                {/* Progress bar line for current */}
                {isCurrent && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: `linear-gradient(90deg, transparent, ${stage.color}, transparent)`,
                    borderRadius: '0 0 var(--radius-md) var(--radius-md)'
                  }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Execution Log Stream */}
        {logs.length > 0 && (
          <div style={{
            background: '#04070d',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            maxHeight: '140px',
            overflowY: 'auto'
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              LIVE AGENT LOG STREAM:
            </div>
            {logs.map((log, index) => (
              <div key={index} style={{
                color: log.includes('error') ? '#f43f5e' : log.includes('completed') ? '#10b981' : '#38bdf8',
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ color: 'var(--text-dim)', fontSize: '0.7rem' }}>[{new Date().toLocaleTimeString()}]</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
