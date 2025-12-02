const courseRepo = require('../repositories/courseRepository')
const declaredPlanRepo = require('../repositories/declaredPlanRepository')
const periodRepo = require('../repositories/periodRepository')
const validationService = require('./validationService')
const testController = require('../controllers/testController') 

const getCourses = async (studentId) => {
    const declaredPlan = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    
    if (!declaredPlan || declaredPlan.status === 'CANCELLED') {
        return {
            totalCredits: 0,
            reservations: [],
            coreCourses: [],
            offerings: [],
            period: null 
        }
    }

    const mockedTime = testController.getMockedTime()
    const now = mockedTime ? mockedTime : new Date()

    let periodInfo = null
    let targetSemesterId = null
    
    const activePeriod = await periodRepo.findActivePeriod(now)
    const nextPeriod = await periodRepo.findNextPeriod(now)

    if (activePeriod) {
        targetSemesterId = activePeriod.semester_id
        periodInfo = {
            status: "OPEN",
            start: activePeriod.start_datetime,
            end: activePeriod.end_datetime,
            limit: activePeriod.cumulative_credit_limit
        }
    } else if (nextPeriod) {
        targetSemesterId = nextPeriod.semester_id 
        periodInfo = {
            status: "CLOSED",
            start: nextPeriod.start_datetime,
            end: nextPeriod.end_datetime,
            limit: nextPeriod.cumulative_credit_limit 
        }
    } else {
        periodInfo = { 
            status: "CLOSED", 
            start: null, 
            end: null,
            limit: 22 
        }
    }

    const coreCourses = await courseRepo.findCoreCoursesByPlan(declaredPlan.plan_id)
    
    const reservations = await courseRepo.findReservationsByStudent(studentId)
    
    let offerings = []
    if (targetSemesterId) {
        offerings = await courseRepo.findCourseOfferingsBySemester(targetSemesterId)
    }

    let totalCredits = 0
    if (targetSemesterId) {
        totalCredits = await courseRepo.calculateTotalCredits(studentId, targetSemesterId)
    }

    return {
        totalCredits,
        reservations: reservations.map(r => ({
            courseCode: r.course_offerings.courses.code,
            courseTitle: r.course_offerings.courses.title,
            credits: r.course_offerings.courses.credits,
            semester: r.course_offerings.semesters.name,
            offeringId: r.course_offering_id
        })),
        coreCourses: coreCourses.map(c => ({
            courseCode: c.courses.code,
            courseTitle: c.courses.title,
            credits: c.courses.credits
        })),
        offerings: offerings.map(o => ({
            offeringId: o.id,
            courseCode: o.courses.code,
            courseTitle: o.courses.title,
            credits: o.courses.credits
        })),
        period: periodInfo 
    }
}

const reserveCourse = async (studentId, offeringId) => {
    const activePeriod = await validationService.checkReservationPeriod()

    const declaredPlan = await declaredPlanRepo.findDeclaredPlanByID(studentId)
    if (!declaredPlan || declaredPlan.status === 'CANCELLED') {
        const err = new Error("Cannot reserve course without a declared plan.")
        err.status = 403
        throw err
    }

    const oId = parseInt(offeringId)
    const offering = await courseRepo.findOfferingById(oId)

    if (!offering) {
        const err = new Error("Course offering not found.")
        err.status = 404
        throw err
    }

    if (offering.semester_id !== activePeriod.semester_id) {
        const err = new Error("This course offering is not in the same semester as the current reservation period.")
        err.status = 409
        err.code = "COURSE_NOT_OFFERED_IN_PERIOD"
        throw err
    }

    const existing = await courseRepo.checkExistingReservation(studentId, oId)
    if (existing) {
        const err = new Error("A reservation already exists for this course offering.")
        err.status = 409
        err.code = "ALREADY_RESERVED"
        throw err
    }

    const currentCredits = await courseRepo.calculateTotalCredits(studentId, activePeriod.semester_id)
    if (currentCredits + offering.courses.credits > activePeriod.cumulative_credit_limit) {
        const err = new Error("Reserving this course would exceed the cumulative credit limit for the current reservation period.")
        err.status = 409
        err.code = "CREDIT_LIMIT_EXCEEDED"
        throw err
    }

    return await courseRepo.createReservation(studentId, oId)
}

const removeReservation = async (studentId, offeringId) => {
    const activePeriod = await validationService.checkReservationPeriod()

    const oId = parseInt(offeringId)
    
    const existing = await courseRepo.checkExistingReservation(studentId, oId)
    if (!existing) {
        const err = new Error("No reservation found for student and course offering.")
        err.status = 404
        err.code = "RESERVATION_NOT_FOUND"
        throw err
    }
    
    const offering = await courseRepo.findOfferingById(oId)
    if (offering.semester_id !== activePeriod.semester_id) {
         const err = new Error("This course offering is not in the same semester as the current reservation period.")
         err.status = 409
         err.code = "COURSE_NOT_OFFERED_IN_PERIOD"
         throw err
    }

    return await courseRepo.deleteReservation(studentId, oId)
}

module.exports = {
    getCourses,
    reserveCourse,
    removeReservation
}
