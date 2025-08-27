'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up (queryInterface) {
    const hash = await bcrypt.hash('admin123', 10);
    await queryInterface.bulkInsert('Usuarios', [{
      nombre: 'Admin',
      correo: 'admin@demo.com',
      contrasena: hash,
      rol: 'ADMIN',
      createdAt: new Date(),
      updatedAt: new Date(),
    }]);
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete('Usuarios', { correo: 'admin@demo.com' });
  }
};