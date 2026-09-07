import React, { useState } from 'react';
import { User, Search, BookOpen, PenTool, ShieldCheck, FileCheck, ArrowRight, Activity, Database, Check } from 'lucide-react';

export default function AgentGraphView({ topic, searchResult, readerResult, report, feedback }) {
  const [selectedNode, setSelectedNode] = useState('writer');

  const nodes = [
    {
      id: 'user',
      title: 'User Prompt',
      subtitle: 'Topic Input',
      icon: User,
      color: '#ec4899',
      status: topic ? 'completed' : 'idle',
      details: `Target Research Query: "${topic || 'N/A'}"`
    },
    {
      id: 'search',
      title: 'Search Agent',
      subtitle: 'Tavily Web Search Tool',
      icon: Search,
      color: '#00f0ff',
      status: searchResult ? 'completed' : 'idle',
      details: searchResult ? searchResult.substring(0, 300) + '...' : 'Waiting for query execution.'
    },
    {
      id: 'reader',
      title: 'Reader Agent',
      subtitle: 'BeautifulSoup Scraper',
      icon: BookOpen,
      color: '#a855f7',
      status: readerResult ? 'completed' : 'idle',
      details: readerResult ? readerResult.substring(0, 300) + '...' : 'Waiting for search links to scrape.'
    },
    {
      id: 'writer',
      title: 'Writer Chain',
      subtitle: 'LangChain LLM Synthesizer',
      icon: PenTool,
      color: '#3b82f6',
      status: report ? 'completed' : 'idle',
      details: report ? report.substring(0, 300) + '...' : 'Waiting for research data payload.'
    },
    {
      id: 'critic',
      title: 'Critic Chain',
      subtitle: 'Evaluation & Verification',
      icon: ShieldCheck,
      color: '#10b981',
      status: feedback ? 'completed' : 'idle',
      details: feedback || 'Waiting for generated report draft.'
    },
    {
      id: 'output',
      title: 'Verified Report',
      subtitle: 'Final Executive Deliverable',
      icon: FileCheck,
      color: '#f59e0b',
      status: (report && feedback) ? 'completed' : 'idle',
      details: 'Final structured markdown report with citations and audit score.'
    }
  ];

  const activeNodeData = nodes.find(n => n.id === selectedNode) || nodes[3];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} />
            <span>Multi-Agent Flow Network Graph</span>
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Interactive topology map displaying payload transformations between nodes
          </p>
        </div>

        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', background: 'rgba(255, 255, 255, 0.05)', padding: '4px 12px', borderRadius: 'var(--radius-full)', border: 'var(--glass-border)' }}>
          Click node to inspect state
        </span>
      </div>

      {/* Network Nodes Grid */}
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', alignItems: 'center' }}>
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;
            const isCompleted = node.status === 'completed';

            return (
              <React.Fragment key={node.id}>
                {/* Node Box */}
                <div
                  onClick={() => setSelectedNode(node.id)}
                  style={{
                    background: isSelected ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.5)',
                    border: isSelected ? `2px solid ${node.color}` : isCompleted ? '1px solid rgba(255, 255, 255, 0.15)' : 'var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 10px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    boxShadow: isSelected ? `0 0 24px ${node.color}40` : 'none',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    background: `${node.color}18`,
                    border: `1px solid ${node.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 8px auto',
                    color: node.color
                  }}>
                    <Icon size={20} />
                  </div>

                  <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#ffffff', marginBottom: '2px' }}>
                    {node.title}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>
                    {node.subtitle}
                  </div>

                  {isCompleted && (
                    <div style={{ marginTop: '6px', fontSize: '0.65rem', color: '#10b981', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                      <Check size={10} /> Active
                    </div>
                  )}
                </div>

                {/* Arrow Connector */}
                {index < nodes.length - 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--text-dim)' }}>
                    <ArrowRight size={14} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Box */}
      {activeNodeData && (
        <div className="glass-panel" style={{ padding: '20px', borderLeft: `4px solid ${activeNodeData.color}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ color: activeNodeData.color }}>
                <activeNodeData.icon size={20} />
              </div>
              <h4 style={{ fontSize: '1rem', color: '#ffffff', fontWeight: '700' }}>
                Node State: {activeNodeData.title}
              </h4>
            </div>
            <span style={{ fontSize: '0.75rem', color: activeNodeData.color, background: `${activeNodeData.color}15`, padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>
              {activeNodeData.subtitle}
            </span>
          </div>

          <div style={{
            background: '#070a12',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            maxHeight: '180px',
            overflowY: 'auto',
            lineHeight: 1.6
          }}>
            {activeNodeData.details}
          </div>
        </div>
      )}
    </div>
  );
}
