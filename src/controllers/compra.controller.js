const { sequelize, Compra, CompraDetalle, Producto, Usuario } = require('../models');

exports.crearCompra = async (req, res) => {
  // body: { items: [{ productoId, cantidad }, ...] }
  const t = await sequelize.transaction();
  try {
    const { items = [] } = req.body;
    if (!items.length) return res.status(400).json({ message: 'Sin items' });

    // calcular total y validar stock
    let total = 0;
    for (const it of items) {
      const p = await Producto.findByPk(it.productoId, { transaction: t, lock: t.LOCK.UPDATE });
      if (!p) throw new Error(`Producto ${it.productoId} no existe`);
      if (p.cantidad < it.cantidad) throw new Error(`Stock insuficiente de ${p.nombre}`);
      total += Number(p.precio) * it.cantidad;
    }

    const compra = await Compra.create({
      usuarioId: req.user.id, fecha: new Date(), total
    }, { transaction: t });

    for (const it of items) {
      const p = await Producto.findByPk(it.productoId, { transaction: t, lock: t.LOCK.UPDATE });
      await CompraDetalle.create({
        compraId: compra.id,
        productoId: p.id,
        cantidad: it.cantidad,
        precioUnitario: p.precio
      }, { transaction: t });
      await p.update({ cantidad: p.cantidad - it.cantidad }, { transaction: t });
    }

    await t.commit();
    res.status(201).json({ id: compra.id });
  } catch (e) {
    await t.rollback();
    res.status(400).json({ message: e.message || 'Error creando compra' });
  }
};

exports.factura = async (req, res, next) => {
  try {
    const compra = await Compra.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id','nombre','correo','rol'] },
        { model: CompraDetalle, as: 'detalles', include: [{ model: Producto, as: 'producto' }] }
      ]
    });
    if (!compra) return res.status(404).json({ message: 'No encontrada' });
    if (req.user.rol !== 'ADMIN' && compra.usuarioId !== req.user.id) {
      return res.status(403).json({ message: 'No autorizado' });
    }
    res.json(compra);
  } catch (e) { next(e); }
};

exports.listarCompras = async (_req, res, next) => {
  try {
    const compras = await Compra.findAll({
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id','nombre','correo'] },
        { model: CompraDetalle, as: 'detalles', include: [{ model: Producto, as: 'producto', attributes: ['id','nombre','numeroLote'] }] }
      ],
      order: [['fecha','DESC']]
    });
    res.json(compras);
  } catch (e) { next(e); }
};

exports.misCompras = async (req, res) => {
  const compras = await Compra.findAll({
    where: { usuarioId: req.user.id },
    order: [['fecha','DESC']]
  });
  res.json(compras);
};


exports.facturaPlana = async (req, res, next) => {
  try {
    const c = await Compra.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id','nombre','correo'] },
        { model: CompraDetalle, as: 'detalles', include: [{ model: Producto, as: 'producto', attributes: ['id','numeroLote','nombre','precio'] }] }
      ]
    });
    if (!c) return res.status(404).json({ message: 'No encontrada' });
    if (req.user.rol !== 'ADMIN' && c.usuarioId !== req.user.id)
      return res.status(403).json({ message: 'No autorizado' });

    const items = c.detalles.map(d => ({
      productoId: d.producto.id,
      nombre: d.producto.nombre,
      numeroLote: d.producto.numeroLote,
      precioUnitario: Number(d.precioUnitario),
      cantidad: d.cantidad,
      subtotal: Number(d.precioUnitario) * d.cantidad
    }));
    res.json({
      facturaId: c.id,
      fecha: c.fecha,
      cliente: c.usuario,
      items,
      total: Number(c.total)
    });
  } catch (e) { next(e); }
};
