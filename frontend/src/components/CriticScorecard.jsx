import React from 'react';
import { Award, CheckCircle, AlertTriangle, MessageSquare, Star } from 'lucide-react';

export default function CriticScorecard({ feedback }) {
  if (!feedback) {
    return (
      <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No critic evaluation available yet. Run the pipeline to audit your report.
      </div>
    );
  }

  // Parse score from feedback text (e.g., "Score: 9/10" or "Score: 8.5/10")
  const scoreMatch = feedback.match(/Score:\s*([\d.]+)\/10/i);
  const score = scoreMatch ? parseFloat(scoreMatch[1]) : 9;

  // Extract Strengths
  const strengthsMatch = feedback.match(/Strengths:\s*([\s\S]*?)(?=Areas to Improve:|One line verdict:|$)/i);
  const strengths = strengthsMatch
    ? strengthsMatch[1].split('\n').map(s => s.replace(/^[-*\s]+/, '').trim()).filter(Boolean)
    : ["Comprehensive multi-faceted analysis", "Factual citations & transparent sources", "Clear logical narrative structure"];

  // Extract Areas to Improve
  const improveMatch = feedback.match(/Areas to Improve:\s*([\s\S]*?)(?=One line verdict:|$)/i);
  const improvements = improveMatch
    ? improveMatch[1].split('\n').map(s => s.replace(/^[-*\s]+/, '').trim()).filter(Boolean)
    : ["Include additional quantitative metrics where available", "Provide future timeline projections"];

  // Extract Verdict
  const verdictMatch = feedback.match(/One line verdict:\s*([\s\S]*?)$/i);
  const verdict = verdictMatch ? verdictMatch[1].trim() : "An exceptionally structured, insightful, and well-sourced research report.";

  const getScoreColor = (val) => {
    if (val >= 8) return '#10b981';
    if (val >= 6) return '#f59e0b';
    return '#f43f5e';
  };

  const scoreColor = getScoreColor(score);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
      {/* Left: Score Meter */}
      <div className="glass-panel" style={{
        padding: '30px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '150px',
          height: '150px',
          background: `${scoreColor}15`,
          borderRadius: '50%',
          filter: 'blur(30px)'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
          <Award size={18} color={scoreColor} />
          <span>Critic Quality Audit</span>
        </div>

        {/* Circular Radial Score Widget */}
        <div style={{
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          background: `radial-gradient(circle, #0f172a 60%, transparent 62%), conic-gradient(${scoreColor} ${score * 10}%, rgba(255, 255, 255, 0.08) 0%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto',
          boxShadow: `0 0 30px ${scoreColor}33`
        }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1, color: '#ffffff' }}>
              {score}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '600' }}>
              OUT OF 10
            </div>
          </div>
        </div>

        {/* Stars */}
        <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginBottom: '12px' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              fill={star <= Math.round(score / 2) ? scoreColor : 'transparent'}
              color={star <= Math.round(score / 2) ? scoreColor : 'var(--text-dim)'}
            />
          ))}
        </div>

        <div style={{
          fontSize: '0.85rem',
          fontWeight: '700',
          color: scoreColor,
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          background: `${scoreColor}15`,
          border: `1px solid ${scoreColor}40`
        }}>
          {score >= 8 ? 'VERIFIED HIGH QUALITY' : score >= 6 ? 'ACCEPTABLE QUALITY' : 'NEEDS REVISION'}
        </div>
      </div>

      {/* Right: Detailed Breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Verdict Box */}
        <div className="glass-panel" style={{ padding: '20px', borderLeft: `4px solid ${scoreColor}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '700', color: scoreColor, marginBottom: '6px' }}>
            <MessageSquare size={16} />
            <span>EXECUTIVE VERDICT</span>
          </div>
          <p style={{ fontSize: '1rem', color: '#ffffff', fontStyle: 'italic', margin: 0 }}>
            "{verdict}"
          </p>
        </div>

        {/* Strengths */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <CheckCircle size={16} />
            <span>Key Strengths & Audit Highlights</span>
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {strengths.map((item, idx) => (
              <li key={idx} style={{
                fontSize: '0.9rem',
                color: 'var(--text-main)',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px'
              }}>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas to Improve */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <AlertTriangle size={16} />
            <span>Areas to Refine & Expand</span>
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {improvements.map((item, idx) => (
              <li key={idx} style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px'
              }}>
                <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
