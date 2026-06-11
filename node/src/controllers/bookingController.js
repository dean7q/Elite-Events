const Booking = require("../models/bookingModel");

// CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    res.status(201).json({
      message: "Booking created successfully",
      data: booking
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL BOOKINGS
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
    .populate("user", "-password")
    .populate("eventType", "-password");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE BOOKING
exports.getBookingbyUser = async (req, res) => {
  console.log(req.params.id);

  try {
    const booking = await Booking.find({ user: req.params.id })
      .populate("user", "-password");
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// GET BOOKING BY EVENT
exports.getBookingbyEvent = async (req, res) => {
  console.log(req.params.id);
  eventType = req.params.id;
  try {
    const booking = await Booking.find({ eventType })
      .populate("eventType", "-password");
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
