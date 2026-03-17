# Tickets de Gestion de Projet - Équipe 1 (Sujet 3)

## Chef de Projet: Adil

Responsabilités:
- Présentation du projet
- Documentation générale
- Coordination générale
- Suivi des tâches

---

## Équipe - Répartition des Tâches

DOCKER - Infrastructure (Aymen)

- [ ] T-001 Setup Dockerfiles - Créer Dockerfiles multi-stage pour chaque service
- [ ] T-002 Docker Compose - Configurer docker-compose.yml avec tous les services
- [ ] T-003 Environment Config - Variables d'environnement et .env.example
- [ ] T-004 Health Checks - Implémenter health checks pour tous les services

Progression: 0/4 tâches

---

BACKEND - Services & APIs (Oussama)

API Gateway:
- [ ] T-005 API Gateway Setup - Express server avec CORS et middleware
- [ ] T-009 Route Proxying - Proxy routes vers les microservices

User Service:
- [ ] T-006 User Service - CRUD, Authentification, JWT
- [ ] T-011 Authentication - Middleware JWT et sécurité

Product Service:
- [ ] T-007 Product Service - Gestion des produits et catalogue

Order Service:
- [ ] T-008 Order Service - Gestion des commandes
- [ ] T-010 Inter-Service Communication - Appels entre services

Progression: 0/7 tâches

---

FRONTEND - React & Axios (Ayoub)

Configuration:
- [ ] T-012 React Setup - Initialiser projet React avec structure
- [ ] T-013 Axios Config - Configuration Axios avec intercepteurs et JWT

Services API:
- [ ] T-014 API Services - Créer services pour User, Product, Order
- [ ] T-020 State Management - Redux ou Context API

Pages et Composants:
- [ ] T-015 Auth Pages - Login, Register, Logout
- [ ] T-016 User Profile - Profil utilisateur et gestion compte
- [ ] T-017 Product Pages - Listing, détails, recherche produits
- [ ] T-018 Cart & Order - Panier, checkout, historique commandes
- [ ] T-019 Layout - Header, Footer, Navigation

Progression: 0/9 tâches

---

## Commandes Utiles

```bash
# Docker
docker-compose up -d          # Démarrer tous les services
docker-compose down           # Arrêter tous les services
docker-compose logs -f        # Voir les logs en temps réel

# Backend (par service)
npm install                   # Installer les dépendances
npm run dev                   # Lancer en mode développement
npm test                      # Lancer les tests

# Frontend
npm start                     # Lancer l'app React
npm run build                 # Build pour production
```

---

Last updated: 17 March 2026
Subject: 3 - Microservices Node.js
Project Manager: Adil
