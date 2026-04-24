# 🎬 Series Review System

Sistema de avaliação de séries por episódio, inspirado no :contentReference[oaicite:0]{index=0}.

---

## 📌 Objetivo

Permitir que usuários avaliem episódios de séries, registrando nota e comentários.

---

## 🧩 Arquitetura

O sistema foi desenvolvido utilizando **arquitetura de microsserviços**, contendo:

- 📺 **Series Service**
  - Gerencia o catálogo de séries

- ⭐ **Review Service**
  - Gerencia avaliações por episódio

- 🌐 **:contentReference[oaicite:1]{index=1}**
  - Atua como API Gateway (reverse proxy)

---

## 🔗 Comunicação

- O `review-service` consulta o `series-service` para validar se a série existe
- Comunicação via HTTP REST

---

## 🚀 Como executar

```bash
docker-compose up --build

## ADRs

- docs/adr/001-microsservicos.md
- docs/adr/002-nginx-api-gateway.md
- docs/adr/003-armazenamento-memoria.md