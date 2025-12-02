const { PrismaClient } = require('../generated/prisma/client');
const prisma = new PrismaClient();

const findAllStudyPlans = async () => {
    return await prisma.study_plans.findMany({orderBy: {id: 'asc'}})
}


module.exports = {
    findAllStudyPlans
}
