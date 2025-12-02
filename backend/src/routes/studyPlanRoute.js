const express = require('express')
const studyPlanController = require('../controllers/studyPlanController')
const router = express.Router()


router.get('/study-plans', studyPlanController.getAllStudyPlan)

module.exports = router

