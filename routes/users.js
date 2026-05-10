const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.get('/', async (req, res) => res.json(await User.find()));

router.get('/:email', async (req, res) => {
  res.json(await User.findOne({ email: req.params.email }));
});

router.post('/', async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  const user = new User({ ...req.body, password: hash });
  await user.save();
  res.json(user);
});

router.put('/:email', async (req, res) => {
  await User.updateOne({ email: req.params.email }, req.body);
  res.send("Modifié");
});

router.delete('/:email', async (req, res) => {
  await User.deleteOne({ email: req.params.email });
  res.send("Supprimé");
});

module.exports = router;