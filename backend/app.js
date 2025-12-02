const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const studyPlanRoute = require('./src/routes/studyPlanRoute')
const declaredPlanRoute = require('./src/routes/declaredPlanRoute')
const courseRoute = require('./src/routes/courseRoute')
const testRoute = require('./src/routes/testRoute');

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use('/intproj25/sy3/itb-ecors/api/v1', studyPlanRoute)
app.use('/intproj25/sy3/itb-ecors/api/v1', declaredPlanRoute)
app.use('/intproj25/sy3/itb-ecors/api/v1', courseRoute)
app.use('/intproj25/sy3/itb-ecors/api/v1/__test__', testRoute);

module.exports = app
