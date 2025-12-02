const courseService = require('../services/courseService')

function toCamel(obj) {
    if (obj instanceof Date) {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(v => toCamel(v));
    }

    if (obj !== null && typeof obj === 'object') {
        const newObj = {};
        for (const key in obj) {
            const camelKey = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
            newObj[camelKey] = toCamel(obj[key]);
        }
        return newObj;
    }
    return obj;
}

const getCourses = async (req, res) => {
    try {
        const { studentId } = req.params
        const result = await courseService.getCourses(studentId)
        res.status(200).json(toCamel(result))
    } catch (err) {
        res.status(err.status || 500).json({ error: err.code, message: err.message })
    }
}

const reserveCourse = async (req, res) => {
    try {
        const { studentId } = req.params
        const { courseOfferingId } = req.body
        const result = await courseService.reserveCourse(studentId, courseOfferingId)
        res.status(201).json(toCamel(result))
    } catch (err) {
        res.status(err.status || 500).json({ error: err.code, message: err.message })
    }
}

const removeReservation = async (req, res) => {
    try {
        const { studentId } = req.params
        const { offeringId } = req.query 
        const result = await courseService.removeReservation(studentId, offeringId)
        res.status(200).json({ message: "Reservation removed successfully" })
    } catch (err) {
        res.status(err.status || 500).json({ error: err.code, message: err.message })
    }
}

module.exports = {
    getCourses,
    reserveCourse,
    removeReservation
}
