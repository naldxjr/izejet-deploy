const mongoose = require('mongoose');

const PerfilSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    unique: true,
    required: true
  },
  telefone: {
    type: String,
    required: true
  },
  endereco: {
    type: String,
    required: true
  },
  licencaMotonauta: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Perfil', PerfilSchema);