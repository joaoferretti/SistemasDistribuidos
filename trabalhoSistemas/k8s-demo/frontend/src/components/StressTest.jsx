import React, { useState } from 'react';

export default function StressTest({ onResult, isStressing, setIsStressing }) {
  const [progress, setProgress] = useState(0);
  const [summary, setSummary] = useState(null);
  const TOTAL = 20;

  const runStressTest = async () => {
    setIsStressing(true);
    setProgress(0);
    setSummary(null);

    let completed = 0;
    const podCounts = {};

    const promises = Array.from({ length: TOTAL }, () =>
      fetch('/api/info')
        .then((res) => res.json())
        .then((data) => {
          completed++;
          setProgress(completed);
          onResult(data);
          podCounts[data.pod] = (podCounts[data.pod] || 0) + 1;
          return data;
        })
        .catch(() => {
          completed++;
          setProgress(completed);
          return null;
        })
    );

    await Promise.allSettled(promises);
    setSummary(podCounts);
    setIsStressing(false);
  };

  const progressPct = (progress / TOTAL) * 100;

  return (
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
        Stress Test
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 12,
        padding: 20,
        border: '1px solid #2a2a4a',
      }}>
        <button
          onClick={runStressTest}
          disabled={isStressing}
          style={{
            padding: '12px 28px',
            borderRadius: 8,
            border: 'none',
            cursor: isStressing ? 'not-allowed' : 'pointer',
            fontWeight: 600,
            fontSize: 14,
            background: isStressing
              ? 'rgba(255,255,255,0.1)'
              : 'linear-gradient(135deg, #f39c12, #e74c3c)',
            color: '#fff',
            transition: 'all 0.2s',
            opacity: isStressing ? 0.6 : 1,
          }}
        >
          {isStressing ? `Enviando... (${progress}/${TOTAL})` : `Stress Test (${TOTAL} requests)`}
        </button>

        {isStressing && (
          <div style={{ marginTop: 14 }}>
            <div style={{
              width: '100%',
              height: 8,
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 4,
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${progressPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #f39c12, #e74c3c)',
                borderRadius: 4,
                transition: 'width 0.15s ease',
              }} />
            </div>
            <div style={{ fontSize: 12, color: '#8892b0', marginTop: 4 }}>
              {progress} / {TOTAL} concluidas
            </div>
          </div>
        )}

        {summary && !isStressing && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#ccd6f6', marginBottom: 8 }}>
              Resultado do Stress Test:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {Object.entries(summary).map(([pod, count]) => (
                <div
                  key={pod}
                  style={{
                    background: 'rgba(0,210,255,0.1)',
                    border: '1px solid rgba(0,210,255,0.2)',
                    borderRadius: 8,
                    padding: '8px 14px',
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: '#8892b0' }}>Pod </span>
                  <span style={{ color: '#ccd6f6', fontFamily: 'monospace', fontWeight: 600 }}>
                    {pod.length > 20 ? '...' + pod.slice(-15) : pod}
                  </span>
                  <span style={{ color: '#8892b0' }}> → </span>
                  <span style={{ color: '#00d2ff', fontWeight: 700 }}>{count}</span>
                  <span style={{ color: '#8892b0' }}> req</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
