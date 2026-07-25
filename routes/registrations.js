const express = require("express");
const router = express.Router();

const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an event
router.post("/", async (req, res) => {
  try {
    const { name, email, eventId } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: "No seats available" });
    }

    const registration = new Registration({
      name,
      email,
      event: eventId,
    });

    await registration.save();

    event.availableSeats--;
    await event.save();

    res.status(201).json(registration);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// View registrations
router.get("/", async (req, res) => {
  try {
    const registrations = await Registration.find().populate("event");
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel registration
router.delete("/:id", async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    const event = await Event.findById(registration.event);

    if (event) {
      event.availableSeats++;
      await event.save();
    }

    await registration.deleteOne();

    res.json({ message: "Registration cancelled successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;