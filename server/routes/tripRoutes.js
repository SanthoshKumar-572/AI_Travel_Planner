const express = require('express');
const router = express.Router();
const {
  generateTrip,
  getMyTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  regenerateDay,
  optimizeBudget,
  selectPlan,
  getSharedTrip
} = require('../controllers/tripController');
const { protect } = require('../middleware/authMiddleware');

// Public route for shared trips
router.get('/share/:shareToken', getSharedTrip);

// Protected trip routes
router.use(protect);
router.post('/generate', generateTrip);
router.get('/', getMyTrips);
router.get('/:id', getTripById);
router.put('/:id', updateTrip);
router.delete('/:id', deleteTrip);
router.post('/:id/regenerate-day', regenerateDay);
router.post('/:id/optimize-budget', optimizeBudget);
router.post('/:id/select-plan', selectPlan);

module.exports = router;
