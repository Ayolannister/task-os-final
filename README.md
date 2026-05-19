# Task Operating System

A containerized task management platform built with a microservices architecture using Docker, Kubernetes, and Helm.

## Architecture

```
Browser → Nginx (port 80)
              ├── / → Frontend (port 3000)
              └── /api → API (port 5000)
                             ├── PostgreSQL (tasks DB)
                             └── Redis (task queue)
                                        └── Worker (processes tasks)
```

## Stack

| Layer | Technology |
|---|---|
| Frontend | Node.js + Express (serves static HTML/JS) |
| API | Node.js + Express |
| Worker | Node.js (background processor) |
| Queue | Redis 7 |
| Database | PostgreSQL 15 |
| Reverse Proxy | Nginx |
| Orchestration | Docker Compose / Kubernetes / Helm |

---

## Running Locally with Docker Compose

### Prerequisites
- Docker & Docker Compose installed
- Docker Hub access to pull private images (login first)

```bash
docker login
```

### Start all services

```bash
git clone https://github.com/Ayolannister/task-operating-system.git
cd task-operating-system

docker compose up -d
```

### Access the app

| Service | URL |
|---|---|
| App (via Nginx) | http://localhost |
| Frontend direct | http://localhost:3000 |
| API direct | http://localhost:5000 |
| API health | http://localhost:5000/health |

### Stop services

```bash
docker compose down
```

### Stop and remove volumes (reset DB)

```bash
docker compose down -v
```

---

## Kubernetes Deployment

### Prerequisites
- A running Kubernetes cluster (minikube, kind, EKS, GKE, etc.)
- `kubectl` configured

### Create namespace

```bash
kubectl create namespace task-system
```

### Apply manifests

```bash
kubectl apply -f api.yaml
kubectl apply -f frontend.yaml
kubectl apply -f worker.yaml
```

### Check pods

```bash
kubectl get pods -n task-system
```

---

## Helm Deployment

```bash
helm install task-system ./task-system -f values.yaml
```

---

## Environment Variables

The `.env` file is used by the API and Worker:

```env
DB_HOST=postgres
DB_USER=dev
DB_PASSWORD=dev
DB_NAME=tasks
REDIS_HOST=redis
```

---

## Features

- Task creation via REST API
- Background worker processing with Redis queue
- Real-time status updates (pending → processing → completed)
- PostgreSQL persistence
- Auto-refreshing frontend (every 3 seconds)
- Nginx reverse proxy routing
- Kubernetes-ready with Helm chart
