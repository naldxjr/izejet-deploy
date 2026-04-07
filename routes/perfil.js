const express = require('express');
const router = express.Router();
const Perfil = require('../models/Perfil');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { usuario, telefone, endereco, licencaMotonauta } = req.body;

    let perfilExistente = await Perfil.findOne({ usuario });
    if (perfilExistente) {
      return res.status(400).json({ 
        msg: "Este usuário já possui um perfil. Regra de 1 para 1 aplicada." 
      });
    }

    const novoPerfil = new Perfil({
      usuario,
      telefone,
      endereco,
      licencaMotonauta
    });

    const perfilSalvo = await novoPerfil.save();
    res.status(201).json(perfilSalvo);

  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Erro no servidor ao criar perfil." });
  }
});

router.get('/:usuarioId', auth, async (req, res) => {
  try {
    const perfil = await Perfil.findOne({ usuario: req.params.usuarioId }).populate('usuario', 'email');
    
    if (!perfil) {
      return res.status(404).json({ msg: "Perfil não encontrado." });
    }

    res.json(perfil);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Erro no servidor." });
  }
});

module.exports = router;