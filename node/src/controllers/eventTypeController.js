const EventType = require("../models/eventTypeModel");

// CREATE EVENT TYPE
exports.createEventType = async (req, res) => {
  try {
    // ✅ UPDATED: Added basePrice to the destructured body fields
    const { name, category, description, priceRange, basePrice, status } = req.body;

    const eventType = new EventType({
      name,
      category,
      description,
      priceRange,
      basePrice: basePrice ? Number(basePrice) : 0, // ✅ UPDATED: Pass basePrice safely as a number
      status
    });

    await eventType.save();

    res.status(201).json({
      message: "Event type created successfully",
      data: eventType
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET ALL EVENT TYPES
exports.getEventTypes = async (req, res) => {
  try {
    const eventTypes = await EventType.find()
      .populate("category", "name")
      .sort({ createdAt: -1 });
    res.json(eventTypes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET EVENT TYPES BY CATEGORY
exports.getEventTypesByCategory = async (req, res) => {
  const category = req.params.categoryId;
  try {
    const types = await EventType.find({ category });
    console.log(types);
    res.json(types);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE EVENT TYPE
exports.updateEventType = async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      category: req.body.category,
      description: req.body.description,
      priceRange: req.body.priceRange,
      basePrice: req.body.basePrice ? Number(req.body.basePrice) : 0, // ✅ UPDATED: Map the incoming body field during update updates
      status: req.body.status
    };

    const updatedEventType = await EventType.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({
      message: "Event type updated successfully",
      data: updatedEventType
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE EVENT TYPE
exports.deleteEventType = async (req, res) => {
  try {
    await EventType.findByIdAndDelete(req.params.id);
    res.json({ message: "Event type deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};