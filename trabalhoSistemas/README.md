# K8s Demo - Balanceamento de Carga no Kubernetes

Aplicacao web que demonstra visualmente o balanceamento de carga do Kubernetes, desenvolvida para a disciplina de Sistemas Distribuidos.

## Arquitetura

```
                    +-------------------+
                    |     Frontend      |
                    |  (React + Nginx)  |
                    |   NodePort:30080  |
                    +---------+---------+
                              |
                    +---------+---------+
                    |  backend-service  |
                    |   (ClusterIP)     |
                    +---------+---------+
                         /         \
                +--------+--+  +---+--------+
                | Backend    |  | Backend    |
                | Pod (Node1)|  | Pod (Node2)|
                +------------+  +------------+
```

- **Frontend**: React (Vite) servido por Nginx, exposto via NodePort na porta 30080
- **Backend**: API Express com 2 replicas distribuidas em nodes diferentes (pod anti-affinity)
- **Balanceamento**: O Service do Kubernetes distribui as requisicoes entre os pods do backend

## Funcionalidades

- **Polling automatico**: Envia requisicoes a cada 2s e mostra qual pod respondeu
- **Workers (Pods)**: Cards mostrando cada pod descoberto, seu node, IP e quantidade de requests atendidos
- **Stress Test**: Dispara 20 requisicoes simultaneas para visualizar a distribuicao de carga
- **Request Log**: Historico das ultimas requisicoes com identificacao do pod

## Pre-requisitos

- Docker
- Kubernetes (Minikube, Kind, ou cluster real)
- kubectl

## Como executar

### 1. Build e push das imagens

```bash
cd k8s-demo
chmod +x build-and-push.sh
./build-and-push.sh
```

### 2. Deploy no Kubernetes

```bash
kubectl apply -f k8s-demo/k8s/
```

### 3. Acessar a aplicacao

```bash
# Com Minikube
minikube service frontend-service --url

# Ou acesse diretamente
# http://<NODE_IP>:30080
```

## Estrutura do Projeto

```
k8s-demo/
├── backend/
│   ├── src/index.js        # API Express (GET /api/info, /api/health)
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.jsx                    # Componente principal
│   │   └── components/
│   │       ├── WorkerCard.jsx         # Card de cada pod
│   │       ├── RequestLog.jsx         # Log de requisicoes
│   │       └── StressTest.jsx         # Teste de carga
│   ├── nginx.conf
│   ├── package.json
│   └── Dockerfile
├── k8s/
│   ├── backend-deployment.yaml   # 2 replicas com anti-affinity
│   ├── backend-service.yaml      # ClusterIP
│   ├── frontend-deployment.yaml  # 1 replica
│   ├── frontend-service.yaml     # NodePort:30080
│   └── configmap.yaml
└── build-and-push.sh
```

## API do Backend

| Endpoint       | Descricao                                         |
| -------------- | ------------------------------------------------- |
| `GET /api/info`   | Retorna nome do pod, node, IP e contador de requests |
| `GET /api/health` | Health check (usado pelos probes do K8s)          |
