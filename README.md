# API REST Produits — Node.js, Express & MySQL

> **Langues / Languages :** [Français](#-français) | [English](#-english)

---

## 🇫🇷 Français

### Présentation
API REST back-end de consultation de produits développée avec **Node.js**, **Express 5** et **MySQL** dans le cadre de ma formation en **DEC Techniques de l'informatique** à l'Institut Grasset (septembre 2026).

### Technologies utilisées
- **Runtime & Framework :** Node.js (CommonJS), Express `^5.2.1`
- **Base de données :** MySQL via `mysql2` (`^3.24.4`)
- **Format d'échange :** JSON (`express.json()`)

### Structure du projet
```text
.
├── config/
│   └── db.js          # Connexion MySQL (mysql2)
├── routes/
│   └── products.js    # Routeur Express (/products)
├── server.js          # Point d'entrée du serveur HTTP (port 3000)
├── package.json       # Métadonnées et dépendances
└── .gitignore
```

### Routes disponibles
| Méthode | Endpoint | Description | Réponses HTTP |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Vérification de disponibilité de l'API (`"Bienvenue sur l'API Produits"`) | `200 OK` |
| `GET` | `/products` | Récupération de la liste des produits depuis la table MySQL `products` (`SELECT * FROM products`) | `200 OK` (JSON) / `500` en cas d'erreur BD |

### Prérequis et lancement en local
1. **Prérequis :** Node.js et un serveur MySQL local (ex. XAMPP sur le port `3307`) contenant la base `idrissi_kaitouni_zineb_product_db` et une table `products`.
2. **Installer les dépendances :**
   ```bash
   npm install
   ```
3. **Démarrer le serveur :**
   ```bash
   node server.js
   ```
4. **Tester l'API** *(navigateur ou Postman)* :
   - `GET http://localhost:3000/`
   - `GET http://localhost:3000/products`

*(Note : la configuration locale XAMPP est actuellement définie dans `config/db.js` pour un usage académique local ; pour un déploiement en production, il est recommandé d'utiliser des variables d'environnement `.env`.)*

---

## 🇬🇧 English

### Overview
Back-end Products REST API built with **Node.js**, **Express 5**, and **MySQL** as part of my **Computer Science Technology (DEC)** program at Institut Grasset (September 2026).

### Tech Stack
- **Runtime & Framework:** Node.js (CommonJS), Express `^5.2.1`
- **Database:** MySQL via `mysql2` (`^3.24.4`)
- **Data Format:** JSON (`express.json()`)

### Project Structure
- `server.js` — Express HTTP server entry point listening on port `3000`, mounting `express.json()`, root route `/`, and `/products`.
- `config/db.js` — MySQL connection setup using `mysql2` (local port `3307`, database `idrissi_kaitouni_zineb_product_db`).
- `routes/products.js` — Express router handling `GET /products` (`SELECT * FROM products`) with JSON response and `500` error handling.

### Available Endpoints
| Method | Endpoint | Description | HTTP Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health / welcome message (`"Bienvenue sur l'API Produits"`) | `200 OK` |
| `GET` | `/products` | Fetches all rows from the MySQL `products` table as JSON | `200 OK` / `500` |

### Local Setup & Testing
1. Ensure Node.js and a local MySQL instance (e.g. XAMPP on port `3307`) with database `idrissi_kaitouni_zineb_product_db` and table `products` are running.
2. Install dependencies and launch the server:
   ```bash
   npm install
   node server.js
   ```
3. Test endpoints in a browser or **Postman** at `http://localhost:3000/` and `http://localhost:3000/products`.

---

**Auteure / Author :** Zineb Idrissi Kaitouni — [LinkedIn](https://www.linkedin.com/in/zineb-idrissi-kaitouni/)
