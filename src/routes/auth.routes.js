const express = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// Ruta pública - Registro
router.post('/register', authController.register);

// Ruta pública - Login
router.post('/login', authController.login);

// Ruta protegida - Obtener perfil (requiere autenticación)
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;
