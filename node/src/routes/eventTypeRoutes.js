const express = require("express");
const router = express.Router();
const eventTypeController = require("../controllers/eventTypeController");

// CREATE EVENT TYPE
router.post("/event-types", eventTypeController.createEventType);

// GET ALL EVENT TYPES
router.get("/event-types", eventTypeController.getEventTypes);

// GET EVENT TYPES BY CATEGORY
router.get("/event-types/category/:categoryId", eventTypeController.getEventTypesByCategory);

// UPDATE EVENT TYPE
router.put("/event-types/:id", eventTypeController.updateEventType);

// DELETE EVENT TYPE
router.delete("/event-types/:id", eventTypeController.deleteEventType);

module.exports = router;
