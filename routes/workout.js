const express = require('express');
const Workout = require('../models/workoutModel');
const { requireAuth } = require('../middleware/requireAuth');
const { createWorkout, getAllWorkouts, getWorkout, deleteWorkout, updateWorkout,  } = require('../controllers/workoutController');

const router = express.Router();

// Require Authentication for all workout routes
router.use(requireAuth);

/**
 * Route : /api/workout
 * Method: GET
 * Description: GET all workout
 * Access: Public
 * Paramater: None
 */
router.get('/', getAllWorkouts)

/**
 * Route : /api/workout/:id
 * Method: GET
 * Description: GET a single workout by its ID
 * Access: Public
 * Paramater: id
 */
router.get('/:id', getWorkout)

/**
 * Route : /api/workout/
 * Method: POST
 * Description: Create / Add a new workout
 * Access: Public
 * Paramater: None
 */
router.post('/', createWorkout)

/**
 * Route : /api/workout/:id
 * Method: DELETE
 * Description: Delete a single workout by its ID
 * Access: Public
 * Paramater: id
 */
router.delete('/:id', deleteWorkout)

/**
 * Route : /api/workout/:id
 * Method: PATCH
 * Description: Update a single workout by its ID
 * Access: Public
 * Paramater: id
 */
router.patch('/:id', updateWorkout)

module.exports = router