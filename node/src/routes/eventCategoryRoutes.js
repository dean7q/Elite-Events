const express = require('express');
const router = express.Router();
const eventCategoryController = require('../controllers/eventCategoryController');

// CRUD ROUTES
router.post('/categories', eventCategoryController.createCategory);
router.get('/categories', eventCategoryController.getCategories);
router.get('/categories/:id', eventCategoryController.getCategory);
router.put('/categories/:id', eventCategoryController.updateCategory);
router.delete('/categories/:id', eventCategoryController.deleteCategory);

module.exports = router;
