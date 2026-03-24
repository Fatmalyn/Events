const express = require('express');
const router = express.Router();
const { getAllEvents, createEvent, deleteEvent } = require('../controllers/eventsController');
const { registerToEvent, getEventRegistrations } = require('../controllers/registrationsController');
const authMiddleware = require('../middleware/auth');

// Events CRUD
router.get('/', getAllEvents);
router.post('/', createEvent);
router.delete('/:id', deleteEvent);

// Registrations
router.post('/:id/register', authMiddleware, registerToEvent);
router.get('/:id/registrations', getEventRegistrations);

module.exports = router;
