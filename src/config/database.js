const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'data.sqlite'));

db.exec(`
  ${`
    CREATE TABLE IF NOT EXISTS solicitudes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ciudadano TEXT NOT NULL,
        tipo_servicio TEXT NOT NULL,
        descripcion TEXT,
        estado TEXT NOT NULL,
        prioridad TEXT NOT NULL,
        fecha_creacion TEXT NOT NULL
    );  
    `}
`);

module.exports = db;