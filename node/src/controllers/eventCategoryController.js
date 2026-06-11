const EventCategory = require('../models/eventCategoryModel');

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const category = new EventCategory({
      name: req.body.name,
      desp: req.body.desp, // 👈 CHANGE THIS from description to desp
      imageUrl: req.body.imageUrl,
      status: req.body.status || 'active'
    });

    await category.save();
    res.status(201).json({ message: "Category created", data: category });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET ALL CATEGORIES
exports.getCategories = async (req, res) => {
  try {
    // ✅ ADD .sort({ _id: -1 }) here
    const categories = await EventCategory.find().sort({ _id: -1 }); 
    res.json(categories);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET ONE CATEGORY
exports.getCategory = async (req, res) => {
  try {
    const category = await EventCategory.findById(req.params.id);
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE CATEGORY
exports.updateCategory = async (req, res) => {
  try {
    const updated = await EventCategory.findByIdAndUpdate(
      req.params.id,
      { 
        name: req.body.name, 
        desp: req.body.desp, // ✅ Use desp
        status: req.body.status 
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE CATEGORY
exports.deleteCategory = async (req, res) => {
  try {
    await EventCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
