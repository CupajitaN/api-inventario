'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CompraDetalle extends Model {
    static associate(models) {
      CompraDetalle.belongsTo(models.Compra,   { as: 'compra',   foreignKey: 'compraId' });
      CompraDetalle.belongsTo(models.Producto, { as: 'producto', foreignKey: 'productoId' });
    }
  }

  CompraDetalle.init({
    compraId: DataTypes.INTEGER,
    productoId: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER,
    precioUnitario: DataTypes.DECIMAL
  }, {
    sequelize,
    modelName: 'CompraDetalle',
  });

  return CompraDetalle;
};
