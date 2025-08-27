'use strict';

module.exports = {
  async up (queryInterface) {
    await queryInterface.bulkInsert('Productos', [
      { numeroLote: 'L-1001', nombre: 'Teclado', precio: 80000, cantidad: 20, fechaIngreso: new Date(), createdAt: new Date(), updatedAt: new Date() },
      { numeroLote: 'L-1002', nombre: 'Mouse',   precio: 40000, cantidad: 50, fechaIngreso: new Date(), createdAt: new Date(), updatedAt: new Date() },
    ]);
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete('Productos', null, {});
  }
};
