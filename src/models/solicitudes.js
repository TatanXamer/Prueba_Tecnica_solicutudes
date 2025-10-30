// models/ticketModel.js
const db = require('../config/database');

const insert = (solicitud) => {
  const stmt = db.prepare(`
    INSERT INTO solicitudes (ciudadano,tipo_servicio,descripcion,estado,prioridad,fecha_creacion)
    VALUES (@ciudadano, @tipo_servicio, @descripcion, @estado, @prioridad, @fecha_creacion)
  `);
  const info = stmt.run(solicitud);
  return info.lastInsertRowid;
};

const getAll = () => {
  return db.prepare('SELECT * FROM solicitudes ORDER BY id DESC').all();
};

const getById = (id) => {
  return db.prepare('SELECT * FROM solicitudes WHERE id = ?').get(id);
};

const updateById = (id, fields) => {
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    UPDATE solicitudes SET ciudadano = @ciudadano, tipo_servicio = @tipo_servicio, descripcion = @descripcion, estado = @estado, prioridad = @prioridad, fecha_creacion = @fecha_creacion
    WHERE id = @id
  `);
  const info = stmt.run({ ...fields, updated_at: now, id });
  return info.changes;
};

const deleteById = (id) => {
  const stmt = db.prepare('DELETE FROM solicitudes WHERE id = ?');
  const info = stmt.run(id);
  return info.changes;
};

module.exports = { insert, getAll, getById, updateById, deleteById };
