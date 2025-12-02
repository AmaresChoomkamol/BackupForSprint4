const periodRepo = require('../repositories/periodRepository');
const testController = require('../controllers/testController'); 

const checkReservationPeriod = async () => {
    const mocked = testController.getMockedTime();
    const now = mocked ? mocked : new Date();
    
    const activePeriod = await periodRepo.findActivePeriod(now);

    if (!activePeriod) {
        const err = new Error("Cannot perform this action because the reservation period is currently closed.");
        err.status = 403;
        err.code = "RESERVATION_CLOSED";
        throw err;
    }
    return activePeriod;
};

module.exports = {
    checkReservationPeriod
};
