const express = require('express');
const router = express.Router();
const autenticarToken = require('../middlewares/autenticarToken');
const autorizarRole = require('../middlewares/autorizarRole');
const userController = require('../controllers/userController');

router.get('/me', autenticarToken, userController.perfil);
router.get('/admin', autenticarToken, autorizarRole('admin'), userController.adminDashboard);

module.exports = router;
