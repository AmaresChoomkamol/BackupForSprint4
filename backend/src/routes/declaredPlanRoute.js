const express = require('express')
const declaredPlanController = require('../controllers/declaredPlanController')
const router = express.Router()

router.get('/students/:studentId/declared-plan', declaredPlanController.getDeclaredPlanByID)
router.post('/students/:studentId/declared-plan', declaredPlanController.addDeclaredPlan)
router.put('/students/:studentId/declared-plan', declaredPlanController.updateDeclaredPlan)
router.delete('/students/:studentId/declared-plan', declaredPlanController.removeDeclaredPlan)



module.exports = router
