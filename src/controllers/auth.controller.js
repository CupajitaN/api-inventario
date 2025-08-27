const { Usuario } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { nombre, correo, contrasena, rol = 'CLIENTE' } = req.body;
    const existe = await Usuario.findOne({ where: { correo }});
    if (existe) return res.status(400).json({ message: 'Correo ya registrado' });

    const hash = await bcrypt.hash(contrasena, 10);
    const user = await Usuario.create({ nombre, correo, contrasena: hash, rol });
    res.status(201).json({ id: user.id, nombre: user.nombre, correo: user.correo, rol: user.rol });
  } catch (e) {
    res.status(500).json({ message: 'Error registrando usuario' });
  }
};

exports.login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;
    const user = await Usuario.findOne({ where: { correo }});
    if (!user) return res.status(400).json({ message: 'Credenciales inválidas' });

    const ok = await bcrypt.compare(contrasena, user.contrasena);
    if (!ok) return res.status(400).json({ message: 'Credenciales inválidas' });

    const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET || 'secretito', { expiresIn: '12h' });
    res.json({ token, usuario: { id: user.id, nombre: user.nombre, rol: user.rol } });
  } catch (e) {
    res.status(500).json({ message: 'Error en login' });
  }
};
