# Microservices Node.js - Projet Équipe 1

## Vue d'ensemble

Ce projet représente une architecture microservices moderne construite avec Node.js. L'objectif est de développer une solution scalable et maintenable basée sur les principes des architectures distribuées.

---

## Objectifs du Projet

- [ ] Implémenter une architecture microservices robuste
- [ ] Utiliser Node.js et les technologies cloud associées
- [ ] Assurer la scalabilité et la maintenabilité
- [ ] Documenter l'intégralité de la solution
- [ ] Garantir une qualité de code élevée

---

## Équipe Projet

Chef de Projet: Adil - Présentation, Documentation, Coordination
Infrastructure: Aymen - Docker, Docker Compose, Containerisation
Backend: Oussama - Microservices (User, Product, Order), API Gateway
Frontend: Ayoub - React, Axios, UI/UX, State Management

---

## Architecture Générale

Cloud Infrastructure (Docker/Kubernetes)
  Microservices (Node.js services: API Gateway, User, Product, Order)
  Service Bus / Message Queue (RabbitMQ / Kafka)
  Database Layer (MongoDB / PostgreSQL)

---

## Technologies Principales

Backend:
- Runtime: Node.js
- Framework: Express.js / Fastify
- Base de données: MongoDB / PostgreSQL
- Message Queue: RabbitMQ / Kafka
- Conteneurisation: Docker

DevOps:
- Orchestration: Kubernetes
- CI/CD: GitHub Actions / GitLab CI
- Monitoring: Prometheus + Grafana
- Logging: ELK Stack

---

## Structure du Projet

```
.
├── services/
│   ├── api-gateway/                # API Gateway (routing, aggregation)
│   │   ├── src/index.js
│   │   ├── package.json
│   │
│   ├── user-service/               # User Management Service
│   │   ├── src/index.js
│   │   ├── package.json
│   │
│   ├── product-service/            # Product Catalog Service
│   │   ├── src/index.js
│   │   ├── package.json
│   │
│   └── order-service/              # Order Management Service
│       ├── src/index.js
│       ├── package.json
│
├── frontend/                        # React Frontend Application
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── services/
│   │       ├── api.js
│   │       ├── userService.js
│   │       ├── productService.js
│   │       └── orderService.js
│   ├── package.json
│   └── Dockerfile
│
├── Dockerfile                      # Base Dockerfile for Node.js services
├── docker-compose.yml              # Container orchestration
├── .env.example                    # Environment variables template
├── README.md                       # This file
└── TICKETS.md                      # Project tickets and tasks
```

---

## Guide de Démarrage

Prérequis:
- Node.js v16+
- Docker & Docker Compose
- Git

Installation:

```bash
# Cloner le projet
git clone <repository-url>
cd Ay-ou-ayouub-cloud

# Copier la configuration d'environnement
cp .env.example .env
```

### Lancer avec Docker Compose

```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier les logs
docker-compose logs -f

# Arrêter tous les services
docker-compose down
```

Services et Ports:
- API Gateway: Port 3000 - http://localhost:3000
- User Service: Port 3001 - http://localhost:3001
- Product Service: Port 3002 - http://localhost:3002
- Order Service: Port 3003 - http://localhost:3003
- Frontend: Port 3100 - http://localhost:3100
- MongoDB: Port 27017 - mongodb://admin:admin123@localhost:27017

### Lancer en développement local

```bash
# Terminal 1: API Gateway
cd services/api-gateway
npm install
npm run dev

# Terminal 2: User Service
cd services/user-service
npm install
npm run dev

# Terminal 3: Product Service
cd services/product-service
npm install
npm run dev

# Terminal 4: Order Service
cd services/order-service
npm install
npm run dev

# Terminal 5: Frontend
cd frontend
npm install
npm start
```

---

## Tickets de Développement

DOCKER - Infrastructure (Aymen):
- [ ] T-001 Setup Dockerfiles
- [ ] T-002 Docker Compose
- [ ] T-003 Environment Config
- [ ] T-004 Health Checks

BACKEND - Services & APIs (Oussama):
- [ ] T-005 Database Setup
- [ ] T-006 User Service
- [ ] T-007 Product Service
- [ ] T-008 Order Service
- [ ] T-009 API Gateway
- [ ] T-010 Error Handling
- [ ] T-011 Authentication

FRONTEND - React & Axios (Ayoub):
- [ ] T-012 React Setup
- [ ] T-013 Axios Config
- [ ] T-014 API Services
- [ ] T-015 Auth Pages
- [ ] T-016 User Profile
- [ ] T-017 Product Pages
- [ ] T-018 Cart & Order
- [ ] T-019 State Management

---

Last Updated: March 17, 2026
Subject: 3 - Microservices Node.js
Project Manager: Adil
