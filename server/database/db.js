const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "../Just.db");
console.log("Using DB at:", dbPath);

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        console.log("Database connection error:", err.message);
    } else {
        console.log("Database connection successful");
    }
});

module.exports = { db };