import Database from "better-sqlite3";

const db = new Database("analytics.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        event_type TEXT NOT NULL,
        delta_ms INTEGER NOT NULL
    );
    `);

    export default db;
