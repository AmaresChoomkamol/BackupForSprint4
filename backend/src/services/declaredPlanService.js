const declaredPlanRepo = require('../repositories/declaredPlanRepository')

//////////// Checking parameter planID ////////////
/*
const validatePlanID = (plan_id) => {
    if (plan_id === undefined || plan_id === null) {
        const err = new Error('plan_id is required')
        err.status = 400
        throw err
    }
}
*/

const checkPlanExists = async (plan_id) => {
     const plan = await declaredPlanRepo.findPlanByID(plan_id)
     if (!plan) {
        const err = new Error(`plan_Id: ${plan_id} not found`)
        err.status = 404
        throw err
    }
}


//////////// zone 1 : find declared plan by id ////////////
const getDeclaredPlanByID = async (studentId) => {
    const declaredPlan = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    if (!declaredPlan) {
        const err = new Error(`No declared plan found for student with id=${studentId}.`);
        err.status = 404;
        err.code = "DECLARED_PLAN_NOT_FOUND"
        throw err;
    }
    return declaredPlan
}


//////////// zone 2 : add new declared plan into database /////////////
const addDeclaredPlan = async (studentId, planId) => {
    const plan_id = parseInt(planId)
    await checkPlanExists(plan_id)

    const exist = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    
    if (exist) {
        if (exist.status === 'DECLARED') {
            const err = new Error(`student_Id: ${studentId} already has a declared plan`)
            err.status = 409
            throw err
        }
        
        if (exist.status === 'CANCELLED') {
             return await declaredPlanRepo.redeclarePlan(studentId, plan_id)
        }
    }

    return await declaredPlanRepo.createDeclaredPlan(studentId, plan_id)
}


//////////// zone 3 : update declared plan ////////////
const changeDeclaredPlan = async (studentId, planId) => {
    const plan_id = parseInt(planId)
    await checkPlanExists(plan_id)

    const existSID = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    if (!existSID) {
        const err = new Error(`No declared plan found for student with id=${studentId}.`)
        err.status = 404
        err.code = "DECLARED_PLAN_NOT_FOUND"
        throw err
    }

    if (existSID.status === 'CANCELLED') {
        const err = new Error("Cannot update the declared plan because it has been cancelled.")
        err.status = 409
        throw err
    }

    return await declaredPlanRepo.updateDeclaredPlan(studentId, plan_id)
}


//////////// zone 4 : delete declared plan /////////////
const removeDeclaredPlan = async (studentId) => {
    const exist = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    if(!exist) {
        const err = new Error(`No declared plan found for student with id=${studentId}.`)
        err.status = 404
        err.code = "DECLARED_PLAN_NOT_FOUND"
        throw err
    }


    if (exist.status === 'CANCELLED') {
        const err = new Error("Cannot cancel the declared plan because it is already cancelled.")
        err.status = 409
        throw err
    }

    return await declaredPlanRepo.deleteDeclaredPlan(studentId)
}

module.exports = {
    getDeclaredPlanByID,
    addDeclaredPlan,
    changeDeclaredPlan,
    removeDeclaredPlan
}
