const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(404).send("Utilisateur introuvable");

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.status(401).send("Mot de passe incorrect");

  const token = jwt.sign({ id: user._id }, process.env.SECRET);

  res.json({ token, user });
});

router.get('/logout', (req, res) => {
  res.send("Déconnecté");
});

module.exports = router;