#!/bin/bash
set -e

echo "========================================="
echo "  K8s Demo - Build & Push"
echo "========================================="

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "Building backend..."
cd "$SCRIPT_DIR/backend"
docker build -t mathferrarisantos/k8s-demo-backend:latest .

echo ""
echo "Pushing backend..."
docker push mathferrarisantos/k8s-demo-backend:latest

echo ""
echo "Building frontend..."
cd "$SCRIPT_DIR/frontend"
docker build -t mathferrarisantos/k8s-demo-frontend:latest .

echo ""
echo "Pushing frontend..."
docker push mathferrarisantos/k8s-demo-frontend:latest

echo ""
echo "========================================="
echo "  Done! Deploy com:"
echo "  kubectl apply -f k8s/"
echo "========================================="
