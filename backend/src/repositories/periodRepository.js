const { PrismaClient } = require('../generated/prisma/client')
const prisma = new PrismaClient()

const findActivePeriod = async (currentDateTime) => {
    return await prisma.reservation_periods.findFirst({
        where: {
            is_active: true,
            start_datetime: { lte: currentDateTime },
            end_datetime: { gte: currentDateTime }
        }
    })
}

const findNextPeriod = async (currentDateTime) => {
    return await prisma.reservation_periods.findFirst({
        where: {
            start_datetime: { gt: currentDateTime }
        },
        orderBy: {
            start_datetime: 'asc'
        }
    })
}

module.exports = {
    findActivePeriod,
    findNextPeriod
}