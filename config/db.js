const mysql = require("mysql2");

const dbmysql = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "idrissi_kaitouni_zineb_product_db",
    port: 3307
});

dbmysql.connect((err) => {
    if (err) {
        console.error("Erreur de connexion à MySQL :", err.message);
    } else {
        console.log("Connexion à MySQL réussie");
    }
});

module.exports = dbmysql;