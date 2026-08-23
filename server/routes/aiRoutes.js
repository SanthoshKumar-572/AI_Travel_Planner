const express = require('express');
const router = express.Router();
const { chatAssistant } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/chat', chatAssistant);

module.exports = router;
