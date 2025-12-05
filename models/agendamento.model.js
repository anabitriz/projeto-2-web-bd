const { DataTypes } = require('sequelize');
const bd = require('../config/database');
const Cliente = require('./cliente.model');
const Servico = require('./servico.model');

const Agendamento = bd.define('Agendamento', {
  horario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  clienteNome: {
    type: DataTypes.STRING,
    allowNull: false
  },
   servicoNome: {
    type: DataTypes.STRING,
    allowNull: false
  },
}, {
  tableName: 'agendamentos'
});

// Definindo as relações
Agendamento.belongsTo(Cliente, { foreignKey: 'clienteId' });
Agendamento.belongsTo(Servico, { foreignKey: 'servicoId' });
Cliente.hasMany(Agendamento, { foreignKey: 'clienteId' });
Servico.hasMany(Agendamento, { foreignKey: 'servicoId' });

module.exports = Agendamento;