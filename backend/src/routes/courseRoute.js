const express = require('express')
const courseController = require('../controllers/courseController')
const router = express.Router()

router.get('/students/:studentId/courses', courseController.getCourses)
router.post('/students/:studentId/reservations', courseController.reserveCourse)
router.delete('/students/:studentId/reservations', courseController.removeReservation)

module.exports = router