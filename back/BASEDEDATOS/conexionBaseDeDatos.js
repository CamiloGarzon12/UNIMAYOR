const oracledb = require("oracledb");

const dbConfig = {
    user: "UNIMAYOR",
    password: "1234",
    connectString: "localhost/XE" // importante para Oracle XE
};

// Función para obtener conexión
async function getConnection() {
    try {
        const connection = await oracledb.getConnection(dbConfig);
        console.log("✅ Conectado a Oracle");
        return connection;
    } catch (err) {
        console.error("❌ Error de conexión:", err);
        throw err;
    }
}

module.exports = getConnection;