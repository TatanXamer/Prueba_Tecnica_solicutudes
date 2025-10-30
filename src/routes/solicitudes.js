// routes/tickets.js
const express = require('express');
const router = express.Router();
const model = require('../models/solicitudes');

router.get('/', (req, res) => {
  const solicitudes = model.getAll();
  res.json(solicitudes);
});

router.get('/:id', (req, res) => {
  const solicitud = model.getById(req.params.id);
  if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });
  res.json(solicitud);
});

router.post('/', (req, res) => {
  const { ciudadano,tipo_servicio,descripcion } = req.body;
  if (!ciudadano) return res.status(400).json({ error: 'ciudadano es requerido' });

  const solicitud = {
    ciudadano,
    tipo_servicio,
    descripcion,
    estado: 'abierto',
    prioridad: 'media',
    fecha_creacion: new Date().toISOString()
  };

  const id = model.insert(solicitud);
  const created = model.getById(id);
  res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const { ciudadano,tipo_servicio,descripcion } = req.body;
  const existing = model.getById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Solicitud no encontrada' });

  model.updateById(req.params.id, {
    ciudadano: ciudadano ?? existing.ciudadano,
    tipo_servicio: tipo_servicio ?? existing.tipo_servicio,
    descripcion: descripcion ?? existing.descripcion
  });

  const updated = model.getById(req.params.id);
  res.status(201).json(updated);
});

router.put('/:id', (req, res) => {
  const { title, description, status } = req.body;
  const existing = model.getById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Ticket no encontrado' });

  model.updateById(req.params.id, {
    title: title ?? existing.title,
    description: description ?? existing.description,
    status: status ?? existing.status
  });

  const updated = model.getById(req.params.id);
  res.json(updated);
});

module.exports = router;
