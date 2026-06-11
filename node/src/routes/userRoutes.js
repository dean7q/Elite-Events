const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// REGISTER
router.post('/register', userController.registerUser);

// LOGIN
router.post('/login', userController.loginUser);

// GET ALL USERS
router.get('/users', userController.getUsers);

// GET ONE USER
router.get('/users/:id', userController.getOneUser);

// DELETE USER
router.delete('/users/:id', userController.deleteUser);

// UPDATE USER
router.put('/users/:id', userController.updateUser);

// ✅ NEWLY ADDED
router.get('/profile', userController.getProfile);



module.exports = router;
