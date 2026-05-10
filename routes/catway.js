const router = require('express').Router();
const Catway = require('../models/Catway');

router.get('/', async (req, res) => res.json(await Catway.find()));

router.get('/:id', async (req, res) => {
  res.json(await Catway.findOne({ catwayNumber: req.params.id }));
});

router.post('/', async (req, res) => {
  const c = new Catway(req.body);
  await c.save();
  res.json(c);
});

router.put('/:id', async (req, res) => {
  await Catway.updateOne(
    { catwayNumber: req.params.id },
    { catwayState: req.body.catwayState }
  );
  res.send("Modifié");
});

router.delete('/:id', async (req, res) => {
  await Catway.deleteOne({ catwayNumber: req.params.id });
  res.send("Supprimé");
});

module.exports = router;
