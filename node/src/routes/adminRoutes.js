const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyAdmin } = require('../middleware/authMiddleware');

// REGISTER ADMIN
router.post('/admin/register', adminController.registerAdmin);

// LOGIN ADMIN
router.post('/admin/login', adminController.adminLogin);

// GET ALL ADMINS
router.get('/admins', verifyAdmin, adminController.getAllAdmins);

// GET ONE ADMIN
router.get('/admin', verifyAdmin, adminController.getOneAdmin);

// DELETE ADMIN
router.delete('/admins/:id', verifyAdmin, adminController.deleteAdmin);

// UPDATE ADMIN
router.put('/admins/:id', verifyAdmin, adminController.updateAdmin);

module.exports = router;