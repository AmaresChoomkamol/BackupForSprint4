const { PrismaClient } = require('../generated/prisma/client')
const prisma = new PrismaClient()

const findCourseOfferingsBySemester = async (semesterId) => {
    return await prisma.course_offerings.findMany({
        where: { semester_id: semesterId },
        include: { courses: true }
    })
}

const findCoreCoursesByPlan = async (planId) => {
    return await prisma.plan_core_courses.findMany({
        where: { plan_id: planId },
        include: { courses: true }
    })
}

const findReservationsByStudent = async (studentId) => {
    return await prisma.course_reservations.findMany({
        where: { student_id: studentId },
        include: {
            course_offerings: {
                include: { courses: true, semesters: true }
            }
        }
    })
}

const findOfferingById = async (offeringId) => {
    return await prisma.course_offerings.findUnique({
        where: { id: offeringId },
        include: { semesters: true, courses: true }
    })
}

const findOfferingByCodeAndSemester = async (courseCode, semesterId) => {
    return await prisma.course_offerings.findFirst({
        where: {
            semester_id: semesterId,
            courses: { code: courseCode }
        }
    })
}

const checkExistingReservation = async (studentId, offeringId) => {
    return await prisma.course_reservations.findUnique({
        where: {
            student_id_course_offering_id: {
                student_id: studentId,
                course_offering_id: offeringId
            }
        }
    })
}

const calculateTotalCredits = async (studentId, semesterId) => {
    const reservations = await prisma.course_reservations.findMany({
        where: {
            student_id: studentId,
            course_offerings: { semester_id: semesterId }
        },
        include: {
            course_offerings: { include: { courses: true } }
        }
    })

    return reservations.reduce((sum, r) => sum + r.course_offerings.courses.credits, 0)
}

const createReservation = async (studentId, offeringId) => {
    return await prisma.course_reservations.create({
        data: {
            student_id: studentId,
            course_offering_id: offeringId
        }
    })
}

const deleteReservation = async (studentId, offeringId) => {
    return await prisma.course_reservations.delete({
        where: {
            student_id_course_offering_id: {
                student_id: studentId,
                course_offering_id: offeringId
            }
        }
    })
}

module.exports = {
    findCourseOfferingsBySemester,
    findCoreCoursesByPlan,
    findReservationsByStudent,
    findOfferingById,
    checkExistingReservation,
    calculateTotalCredits,
    createReservation,
    deleteReservation,
    findOfferingByCodeAndSemester
}