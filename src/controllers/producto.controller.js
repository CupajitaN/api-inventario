const { Producto } = require('../models');

exports.listar = async (_req, res) => {
  const items = await Producto.findAll();
  res.json(items);
};

exports.obtener = async (req, res) => {
  const item = await Producto.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'No encontrado' });
  res.json(item);
};

exports.crear = async (req, res) => {
  try {
    const item = await Producto.create(req.body);
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ message: 'Datos inválidos' });
  }
};

exports.actualizar = async (req, res) => {
  const item = await Producto.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'No encontrado' });
  await item.update(req.body);
  res.json(item);
};

exports.eliminar = async (req, res) => {
  const item = await Producto.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: 'No encontrado' });
  await item.destroy();
  res.status(204).end();
};
