const { PrismaClient } = require('../generated/prisma/client')
const prisma = new PrismaClient()

//////////// zone 1 : find declared plan by id ////////////
const findDeclaredPlanByID = async (studentId) => {
    return await prisma.declared_plans.findUnique({
            where: { student_id: studentId }
        })
}

//////////// zone 2 : add new declared plan into database /////////////
const createDeclaredPlan = async (studentId, planId) => {
    return await prisma.declared_plans.create({
        data: {
            student_id: studentId,
            plan_id: planId,
            status: 'DECLARED' // Default status
        }
    })
}

const redeclarePlan = async (studentId, planId) => {
    return await prisma.declared_plans.update({
        where: { student_id: studentId },
        data: { 
            plan_id: planId,
            status: 'DECLARED'         }
    })
}

//////////// zone 3 : update declared plan ////////////
const updateDeclaredPlan = async (studentId, newPlan) => {
    return await prisma.declared_plans.update({
        where: {student_id: studentId},
        data: {plan_id: newPlan}
    })
}

//////////// zone 4 : "Cancel" declared plan (Soft Delete) /////////////
const deleteDeclaredPlan = async (studentId) => {
    return await prisma.declared_plans.update({
        where: { student_id: studentId },
        data: {
            status: 'CANCELLED'
        }
    })
}

//////////// zone A : find study plan by id ////////////
const findPlanByID = async (planId) => {
    return await prisma.study_plans.findUnique({where: {id: planId}})
}

module.exports = {
    findDeclaredPlanByID,
    createDeclaredPlan,
    redeclarePlan,
    updateDeclaredPlan,
    deleteDeclaredPlan,
    findPlanByID,
}
