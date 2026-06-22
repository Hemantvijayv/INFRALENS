const express = require('express');
const router = express.Router();
const { createAlert, getAlertsByCity, deleteAlert } = require('../controllers/alertController');
const { authAdmin, authUser } = require('../middleware/auth.middleware');

// 👥 View permissions
router.get('/', authUser, getAlertsByCity);

// 👑 Write & Modification permissions
router.post('/', authAdmin, createAlert);
router.delete('/:id', authAdmin, deleteAlert);

module.exports = router;