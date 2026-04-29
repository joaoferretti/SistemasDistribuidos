import React, { useState, useEffect, useRef, useCallback } from 'react';
import WorkerCard from './components/WorkerCard.jsx';
import RequestLog from './components/RequestLog.jsx';
import StressTest from './components/StressTest.jsx';

const styles = {
  body: {
    margin: 0,
    padding: 0,
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29 0%, #1a1a2e 50%, #16213e 100%)',
    color: '#e0e0e0',
    fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '24px 20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: 700,
    background: 'linear-gradient(90deg, #00d2ff, #3a7bd5)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
  },
  subtitle: {
    fontSize: 14,
    color: '#8892b0',
    marginTop: 6,
  },
  controls: {
    display: 'flex',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 28,
  },
  btn: {
    padding: '10px 24px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
    transition: 'all 0.2s',
  },
  btnPoll: (isPolling) => ({
    background: isPolling ? '#e74c3c' : '#2ecc71',
    color: '#fff',
  }),
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: '#ccd6f6',
    marginBottom: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  workersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 16,
  },
  emptyState: {
    textAlign: 'center',
    padding: '48px 20px',
    color: '#8892b0',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    border: '1px dashed #2a2a4a',
  },
  statsBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: 32,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  stat: {
    textAlign: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 700,
    color: '#00d2ff',
  },
  statLabel: {
    fontSize: 12,
    color: '#8892b0',
    marginTop: 2,
  },
};

export default function App() {
  const [logs, setLogs] = useState([]);
  const [podStats, setPodStats] = useState({});
  const [isPolling, setIsPolling] = useState(true);
  const [isStressing, setIsStressing] = useState(false);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const totalRequests = logs.length;
  const uniquePods = Object.keys(podStats).length;

  const handleResponse = useCallback((data) => {
    setError(null);
    setLogs((prev) => [data, ...prev].slice(0, 20));
    setPodStats((prev) => ({
      ...prev,
      [data.pod]: {
        count: (prev[data.pod]?.count || 0) + 1,
        node: data.node,
        ip: data.ip,
        lastSeen: Date.now(),
      },
    }));
  }, []);

  const fetchInfo = useCallback(async () => {
    try {
      const res = await fetch('/api/info');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      handleResponse(data);
    } catch (err) {
      setError('Sem conexao com o backend. Verifique se os pods estao rodando.');
    }
  }, [handleResponse]);

  useEffect(() => {
    if (isPolling) {
      fetchInfo();
      intervalRef.current = setInterval(fetchInfo, 2000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPolling, fetchInfo]);

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>K8s Demo</h1>
          <p style={styles.subtitle}>
            Visualizacao de balanceamento de carga no Kubernetes — Sistemas Distribuidos
          </p>
        </header>

        <div style={styles.statsBar}>
          <div style={styles.stat}>
            <div style={styles.statValue}>{totalRequests}</div>
            <div style={styles.statLabel}>Total de Requests</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statValue}>{uniquePods}</div>
            <div style={styles.statLabel}>Pods Descobertos</div>
          </div>
        </div>

        <div style={styles.controls}>
          <button
            style={{ ...styles.btn, ...styles.btnPoll(isPolling) }}
            onClick={() => setIsPolling((p) => !p)}
          >
            {isPolling ? 'Pausar Polling' : 'Retomar Polling'}
          </button>
        </div>

        {error && (
          <div style={{
            textAlign: 'center',
            padding: '12px 20px',
            marginBottom: 20,
            background: 'rgba(231,76,60,0.15)',
            border: '1px solid rgba(231,76,60,0.3)',
            borderRadius: 8,
            color: '#e74c3c',
            fontSize: 14,
          }}>
            {error}
          </div>
        )}

        <div style={styles.section}>
          <div style={styles.sectionTitle}>
            <span>Workers (Pods)</span>
          </div>
          {uniquePods === 0 ? (
            <div style={styles.emptyState}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>&#9881;</div>
              <div style={{ fontSize: 16, marginBottom: 6 }}>Nenhum pod detectado ainda</div>
              <div style={{ fontSize: 13 }}>
                Aguardando respostas do backend...
              </div>
            </div>
          ) : (
            <div style={styles.workersGrid}>
              {Object.entries(podStats).map(([podName, info]) => (
                <WorkerCard
                  key={podName}
                  podName={podName}
                  node={info.node}
                  ip={info.ip}
                  count={info.count}
                  totalRequests={totalRequests}
                  isActive={Date.now() - info.lastSeen < 3000}
                />
              ))}
            </div>
          )}
        </div>

        <div style={styles.section}>
          <StressTest
            onResult={handleResponse}
            isStressing={isStressing}
            setIsStressing={setIsStressing}
          />
        </div>

        <div style={styles.section}>
          <RequestLog logs={logs} />
        </div>
      </div>
    </div>
  );
}
