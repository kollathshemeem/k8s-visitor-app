# Multi-Tier Node.js + Redis Visitor App on Kubernetes

A real-world DevOps project demonstrating Git branching workflows, non-root Docker containerization, and high-availability Kubernetes orchestration.

## Architecture
- **Frontend/API:** Node.js (Express) running 3 replicas behind a `NodePort` Service (`30090`).
- **Database:** Redis (`7-alpine`) deployed internally via a `ClusterIP` Service (`redis-service`).
- **Configuration:** Externalized via Kubernetes `ConfigMap` (`visitor-app-config`).
- **Resilience:** Configured with resource requests/limits, HTTP `/health` liveness probes, self-healing pods, and zero-downtime rolling updates.

## Quick Start
```bash
kubectl create namespace visitor-prod
kubectl apply -f k8s/ -n visitor-prod
curl \$(minikube ip):30090
```
