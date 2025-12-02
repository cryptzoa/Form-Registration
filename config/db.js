const mysql = require("mysql2");

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "user_registration",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Get promise-based pool for async/await
const promisePool = pool.promise();

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Error koneksi ke MySQL:", err.message);
    console.error("💡 Pastikan MySQL sudah berjalan di XAMPP/Laragon");
    console.error("💡 Cek kredensial di file .env");
  } else {
    console.log("✅ Koneksi MySQL berhasil!");
    connection.release();
  }
});

module.exports = promisePool;
