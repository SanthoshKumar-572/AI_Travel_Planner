const express = require('express');
const router = express.Router();
const { getPlacePhoto, getPlaceDetails } = require('../controllers/placesController');

router.get('/photo', getPlacePhoto);
router.get('/info', getPlaceDetails);

module.exports = router;
