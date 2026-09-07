import React from 'react';
import { X, History, Trash2, Calendar, FileText, ArrowRight, ExternalLink } from 'lucide-react';

export default function HistoryDrawer({ isOpen, onClose, historyList, onSelectSession, onClearHistory, onDeleteSession }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
      background: 'rgba(4, 7, 13, 0.75)',
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        height: '100%',
        background: '#0a0e19',
        borderLeft: 'var(--glass-border)',
        boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideIn 0.25s ease-out'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: 'var(--glass-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.8)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ color: '#00f0ff' }}>
              <History size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: '#ffffff', margin: 0 }}>
                Research Sessions
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                Saved in local workspace history ({historyList.length})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* List of Sessions */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {historyList.length === 0 ? (
            <div style={{
              padding: '60px 20px',
              textAlign: 'center',
              color: 'var(--text-dim)'
            }}>
              <FileText size={40} style={{ margin: '0 auto 12px auto', opacity: 0.4 }} />
              <p style={{ fontSize: '0.9rem' }}>No saved research history yet.</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>
                Run research topics to automatically archive reports here.
              </p>
            </div>
          ) : (
            historyList.map((session) => (
              <div
                key={session.id}
                className="glass-panel glass-panel-hover"
                style={{ padding: '16px', borderRadius: 'var(--radius-md)', cursor: 'pointer', position: 'relative' }}
                onClick={() => {
                  onSelectSession(session);
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '0.95rem', color: '#ffffff', fontWeight: '700', lineHeight: 1.3 }}>
                    {session.topic}
                  </h4>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-dim)',
                      cursor: 'pointer',
                      padding: '4px'
                    }}
                    title="Delete session"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={12} />
                    <span>{new Date(session.timestamp).toLocaleDateString()} {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>

                  <span style={{
                    color: '#00f0ff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: '600'
                  }}>
                    <span>View Report</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {historyList.length > 0 && (
          <div style={{
            padding: '16px 20px',
            borderTop: 'var(--glass-border)',
            background: 'rgba(15, 23, 42, 0.9)'
          }}>
            <button
              onClick={onClearHistory}
              style={{
                width: '100%',
                background: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                color: '#f43f5e',
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Trash2 size={16} />
              <span>Clear All History</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
