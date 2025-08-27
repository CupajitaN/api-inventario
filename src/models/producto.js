'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Producto extends Model {
    static associate(models) {
      Producto.hasMany(models.CompraDetalle, { as: 'detalles', foreignKey: 'productoId' });
    }
  }

  Producto.init({
    numeroLote: DataTypes.STRING,
    nombre: DataTypes.STRING,
    precio: DataTypes.DECIMAL,
    cantidad: DataTypes.INTEGER,
    fechaIngreso: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Producto',
  });

  return Producto;
};
