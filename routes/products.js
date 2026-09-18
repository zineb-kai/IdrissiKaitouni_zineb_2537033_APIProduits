// Express pour les routes
const express = require("express");
//importer la connexion a la base de données
const dbmysql = require("../config/db");
//creer une instance du routeur
const router = express.Router();

router.get("/", (req, res) => {
    const sql = "SELECT * FROM products";

    dbmysql.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                error: "Erreur lors de la récupération des produits"
            });
        }

        res.status(200).json(results);
    });
});




//exporter le router pour l'utiliser dans d'autres fichiers
module.exports = router;