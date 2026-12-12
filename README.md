# Visitor Counter App on Kubernetes

Containerized Node.js and Redis web application deployed on Kubernetes with persistent storage and secrets management.

## Stack & Features
- **App Tier:** 3 Node.js replicas behind NodePort `30090` with `/health` probes.
- **Data Tier:** Redis (`7-alpine`) backed by a `1Gi` `PersistentVolumeClaim` (`redis-pvc`).
- **Security:** Non-root container user and Kubernetes `Secret` (`redis-secret`) authentication.
