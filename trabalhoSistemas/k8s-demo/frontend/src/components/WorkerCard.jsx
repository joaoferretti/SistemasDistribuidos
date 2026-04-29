import React from 'react';

const pulseKeyframes = `
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.4); }
  70% { box-shadow: 0 0 0 12px rgba(46, 204, 113, 0); }
  100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
}
`;

export default function WorkerCard({ podName, node, ip, count, totalRequests, isActive }) {
  const percentage = totalRequests > 0 ? ((count / totalRequests) * 100).toFixed(1) : 0;

  return (
    <>
      <style>{pulseKeyframes}</style>
      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          borderRadius: 12,
          padding: 20,
          border: isActive ? '2px solid #2ecc71' : '2px solid #2a2a4a',
          animation: isActive ? 'pulse 2s infinite' : 'none',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 28 }}>&#128421;&#65039;</span>
          <div>
            <div style={{
              fontSize: 14,
              fontWeight: 700,
              color: isActive ? '#2ecc71' : '#ccd6f6',
              wordBreak: 'break-all',
            }}>
              {podName}
            </div>
            <div style={{ fontSize: 11, color: '#8892b0' }}>
              {isActive ? 'Ativo' : 'Inativo'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#8892b0' }}>Node:</span>
            <span style={{ color: '#ccd6f6', fontFamily: 'monospace' }}>{node}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#8892b0' }}>IP:</span>
            <span style={{ color: '#ccd6f6', fontFamily: 'monospace' }}>{ip}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#8892b0' }}>Requests:</span>
            <span style={{ color: '#00d2ff', fontWeight: 700 }}>{count}</span>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 11,
            color: '#8892b0',
            marginBottom: 4,
          }}>
            <span>Distribuicao</span>
            <span>{percentage}%</span>
          </div>
          <div style={{
            width: '100%',
            height: 8,
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 4,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${percentage}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #00d2ff, #3a7bd5)',
              borderRadius: 4,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </div>
      </div>
    </>
  );
}
