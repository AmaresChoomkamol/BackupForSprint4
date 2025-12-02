const periodRepo = require('../repositories/periodRepository')

const checkReservationPeriod = async () => {
    const now = new Date()
    const activePeriod = await periodRepo.findActivePeriod(now)

    if (!activePeriod) {
        const err = new Error("Cannot perform this action because the reservation period is currently closed.")
        err.status = 403
        err.code = "RESERVATION_CLOSED"
        throw err
    }

    return activePeriod
}

module.exports = {
    checkReservationPeriod
}