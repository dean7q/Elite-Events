const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

router.post("/bookings", bookingController.createBooking);
router.get("/bookings", bookingController.getBookings);
router.get("/bookings/byuser/:id", bookingController.getBookingbyUser);
router.get("/bookings/byevent/:id", bookingController.getBookingbyEvent);

module.exports = router;
