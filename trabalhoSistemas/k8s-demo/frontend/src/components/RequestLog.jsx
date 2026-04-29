import React from 'react';

const fadeInKeyframes = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

export default function RequestLog({ logs }) {
  return (
    <>
      <style>{fadeInKeyframes}</style>
      <div>
        <div style={{
          fontSize: 18,
          fontWeight: 600,
          color: '#ccd6f6',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span>Log de Requisicoes</span>
          <span style={{ fontSize: 13, color: '#8892b0', fontWeight: 400 }}>
            (ultimas {logs.length})
          </span>
        </div>

        {logs.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '32px 20px',
            color: '#8892b0',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: 12,
            border: '1px dashed #2a2a4a',
            fontSize: 14,
          }}>
            Nenhuma requisicao registrada ainda.
          </div>
        ) : (
          <div style={{
            maxHeight: 400,
            overflowY: 'auto',
            borderRadius: 12,
            border: '1px solid #2a2a4a',
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.06)' }}>
                  {['Horario', 'Pod', 'Node', 'IP'].map((h) => (
                    <th key={h} style={{
                      padding: '10px 14px',
                      textAlign: 'left',
                      color: '#8892b0',
                      fontWeight: 600,
                      position: 'sticky',
                      top: 0,
                      background: '#1a1a2e',
                      borderBottom: '1px solid #2a2a4a',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr
                    key={`${log.timestamp}-${i}`}
                    style={{
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)',
                      animation: 'fadeIn 0.3s ease',
                    }}
                  >
                    <td style={{ padding: '8px 14px', fontFamily: 'monospace', color: '#8892b0' }}>
                      {new Date(log.timestamp).toLocaleTimeString('pt-BR')}
                    </td>
                    <td style={{
                      padding: '8px 14px',
                      fontFamily: 'monospace',
                      color: '#ccd6f6',
                      maxWidth: 200,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {log.pod}
                    </td>
                    <td style={{ padding: '8px 14px', fontFamily: 'monospace', color: '#ccd6f6' }}>
                      {log.node}
                    </td>
                    <td style={{ padding: '8px 14px', fontFamily: 'monospace', color: '#ccd6f6' }}>
                      {log.ip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
