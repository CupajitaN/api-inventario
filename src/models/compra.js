'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Compra extends Model {
    static associate(models) {
      Compra.belongsTo(models.Usuario, { as: 'usuario', foreignKey: 'usuarioId' });
      Compra.hasMany(models.CompraDetalle, { as: 'detalles', foreignKey: 'compraId' });
    }
  }

  Compra.init({
    usuarioId: DataTypes.INTEGER,
    fecha: DataTypes.DATE,
    total: DataTypes.DECIMAL
  }, {
    sequelize,
    modelName: 'Compra',
  });

  return Compra;
};
