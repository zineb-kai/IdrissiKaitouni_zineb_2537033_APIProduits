// premier serveur node.js
//importer express
const express = require("express");

//creer une instance de notre serveur  sinon ca ne va pas marcher
const server = express();

// Importer la connexion MySQL
const dbmysql = require("./config/db");

//importer les routes pour les produits
const productsRoutes = require("./routes/products");

// Middleware pour lire les données JSON
server.use(express.json());

// Utiliser les routes des produits
server.use("/products", productsRoutes);


// Route principale
server.get("/", (req, res) => {
    res.status(200).send("Bienvenue sur l'API Produits");
});

// Démarrer le serveur sur le port 3000
server.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});