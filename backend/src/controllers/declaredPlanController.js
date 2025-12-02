const declaredPlanService = require('../services/declaredPlanService')
const {json} = require("express");
//////////// แปลง snake_case เป็น camelCase ////////////
function toCamel(obj) {
    const newObj = {};
    for (const key in obj) {
        const camelKey = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
        newObj[camelKey] = obj[key];
    }
    return newObj;
}



//////////// zone 1 : find declared plan by id ////////////
const getDeclaredPlanByID = async (req, res) => {
    try {
        const { studentId } = req.params
        const result = await declaredPlanService.getDeclaredPlanByID(studentId)
        res.status(200).json(toCamel(result))
    } catch (err) {
        res.status(err.status || 500).json({
            error: err.code || "DECLARED_PLAN_NOT_FOUND",
            message: err.message
        })
    }
}



//////////// zone 2 : add new declared plan into database /////////////
const addDeclaredPlan = async (req, res) => {
    try {
        const { plan_id, planId } = req.body
        const planIdFinal = planId ?? plan_id
        const { studentId } = req.params
        const result = await declaredPlanService.addDeclaredPlan(studentId, planIdFinal)
        res.status(201).json(toCamel(result))
    } catch (err) {
        res.status(err.status || 500).json({
            error: err.code,
            message: err.message
        })
    }
}

//////////// zone 3 : update declared plan ////////////
const updateDeclaredPlan = async (req, res) => {
    try {
        const { planId } = req.body
        const { studentId } = req.params
        const result = await declaredPlanService.changeDeclaredPlan(studentId, planId)
        res.status(200).json(toCamel(result))
    } catch (err) {
        if (err.status === 409) {
            return res.status(409).json({
                error: err.code || "CANCELLED_DECLARED_PLAN",
                message: err.message
            });
        }

        if (err.status === 404) {
            return res.status(404).json({
                error: err.code || "DECLARED_PLAN_NOT_FOUND",
                message: err.message
            });
        }
    }
}


//////////// zone 4 : delete declared plan /////////////
const removeDeclaredPlan = async (req, res) => {
    try {
        const {studentId} = req.params
        const result = await declaredPlanService.removeDeclaredPlan(studentId)
        res.status(200).json(toCamel(result))
    } catch (err) {
        if (err.status === 409) {
            return res.status(409).json({
                error: err.code || "CANCELLED_DECLARED_PLAN",
                message: err.message
            });
        }

        if (err.status === 404) {
            return res.status(404).json({
                error: err.code || "DECLARED_PLAN_NOT_FOUND",
                message: err.message
            });
        }

    }

}



module.exports = {
    getDeclaredPlanByID,
    updateDeclaredPlan,
    addDeclaredPlan,
    removeDeclaredPlan

}
