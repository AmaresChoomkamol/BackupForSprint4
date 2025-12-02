const studyPlanRepo = require('../repositories/studyPlanRepository')

const listAllStudyPlans = async () => {
    return await studyPlanRepo.findAllStudyPlans()
}

module.exports = {
    listAllStudyPlans
}
