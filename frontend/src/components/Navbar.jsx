import React from 'react';
import { Cpu, History, Zap, AlertCircle } from 'lucide-react';

export default function Navbar({ backendStatus, onToggleHistory, isSimulating, setIsSimulating, historyCount }) {
  return (
    <header style={{
      padding: '24px 40px 16px 40px',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'rgba(8, 9, 13, 0.9)',
      backdropFilter: 'blur(20px)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      {/* Top Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Left Status Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 14px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(18, 20, 28, 0.8)',
            border: '1px solid var(--border-color)',
            fontSize: '0.78rem'
          }}>
            {backendStatus === 'online' ? (
              <>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }} />
                <span style={{ color: '#10b981', fontWeight: '600' }}>Backend Online</span>
              </>
            ) : backendStatus === 'connecting' ? (
              <>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} className="pulsing-orange" />
                <span style={{ color: '#f59e0b', fontWeight: '600' }}>Connecting...</span>
              </>
            ) : (
              <>
                <AlertCircle size={14} color="#f43f5e" />
                <span style={{ color: '#f43f5e', fontWeight: '600' }}>Offline (Fallback Active)</span>
              </>
            )}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(255, 85, 0, 0.08)',
            border: '1px solid rgba(255, 85, 0, 0.25)',
            fontSize: '0.78rem',
            color: '#ff6600'
          }}>
            <Cpu size={14} />
            <span>Groq LLM Swarm</span>
          </div>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            style={{
              background: isSimulating ? 'rgba(255, 85, 0, 0.15)' : 'rgba(255, 255, 255, 0.04)',
              border: isSimulating ? '1px solid rgba(255, 85, 0, 0.4)' : '1px solid var(--border-color)',
              color: isSimulating ? '#ff5500' : 'var(--text-muted)',
              padding: '7px 14px',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition)'
            }}
          >
            <Zap size={14} color={isSimulating ? '#ff5500' : 'currentColor'} />
            <span>{isSimulating ? 'Simulation Mode' : 'Live API Mode'}</span>
          </button>

          <button
            onClick={onToggleHistory}
            className="btn-secondary"
            style={{ padding: '7px 14px', fontSize: '0.8rem' }}
          >
            <History size={15} />
            <span>History</span>
            {historyCount > 0 && (
              <span style={{
                background: 'var(--orange)',
                color: '#ffffff',
                borderRadius: 'var(--radius-full)',
                padding: '1px 6px',
                fontSize: '0.68rem',
                fontWeight: '800'
              }}>
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main ResearchMind Header Section */}
      <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '10px' }}>
        <div style={{
          fontSize: '0.72rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: '700',
          letterSpacing: '0.25em',
          color: '#ff5500',
          textTransform: 'uppercase',
          marginBottom: '8px'
        }}>
          MULTI-AGENT AI SYSTEM
        </div>

        <h1 style={{
          fontSize: '3.6rem',
          fontWeight: '800',
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          margin: 0
        }}>
          <span style={{ color: '#ffffff' }}>Research</span>
          <span style={{ color: '#ff5500', marginLeft: '2px' }}>Mind</span>
        </h1>

        <p style={{
          fontSize: '1rem',
          color: 'var(--text-muted)',
          maxWidth: '680px',
          margin: '12px auto 0 auto',
          lineHeight: 1.5
        }}>
          Four specialized AI agents collaborate — searching, scraping, writing, and critiquing — to deliver a polished research report on any topic.
        </p>
      </div>
    </header>
  );
}
