const studyPlanService = require('../services/studyPlanService');
function toCamel(obj) {
    if (Array.isArray(obj)) {
        return obj.map(v => toCamel(v));
    } else if (obj !== null && typeof obj === 'object') {
        const newObj = {};
        for (const key in obj) {
            const camelKey = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
            newObj[camelKey] = toCamel(obj[key]);
        }
        return newObj;
    }
    return obj;
}

const getAllStudyPlan = async (req, res) => {
    try {
        const plans = await studyPlanService.listAllStudyPlans()
        res.status(200).json(toCamel(plans))
    } catch (err) {
        console.log(`Error getting study plans list: ${err}`)
        res.status(500).json({ error: 'Internal Server Error' });
    }
}




module.exports = {
    getAllStudyPlan
}
