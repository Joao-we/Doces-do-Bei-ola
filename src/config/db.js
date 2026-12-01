const mysql = require('mysql2/promise');

const url = new URL(process.env.DATABASE_URL);

const pool = mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    ssl: {
        servername: url.hostname
    },
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
});

module.exports = pool;