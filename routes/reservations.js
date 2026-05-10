const router = require('express').Router();
const Reservation = require('../models/Reservation');

// GET ALL FOR CATWAY
router.get('/:id/reservations', async (req, res) => {
  res.json(await Reservation.find({ catwayNumber: req.params.id }));
});

// GET ONE
router.get('/:id/reservations/:idReservation', async (req, res) => {
  res.json(await Reservation.findById(req.params.idReservation));
});

// CREATE
router.post('/:id/reservations', async (req, res) => {
  const reservation = new Reservation({
    catwayNumber: req.params.id,
    clientName: req.body.clientName,
    boatName: req.body.boatName,
    startDate: req.body.startDate,
    endDate: req.body.endDate
  });

  await reservation.save();
  res.json(reservation);
});

// UPDATE (CORRIGÉ)
router.put('/:id/reservations/:idReservation', async (req, res) => {
  await Reservation.findByIdAndUpdate(
    req.params.idReservation,
    req.body
  );

  res.send("Modifié");
});

// DELETE
router.delete('/:id/reservations/:idReservation', async (req, res) => {
  await Reservation.findByIdAndDelete(req.params.idReservation);
  res.send("Supprimé");
});

module.exports = router;