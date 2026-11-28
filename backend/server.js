const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const path = require('path')

const Student = require('./models/Student')
const Course = require('./models/Course')
const Enrollment = require('./models/Enrollment')
const studentRoutes = require('./routes/students')
const courseRoutes = require('./routes/courses')
const enrollmentRoutes = require('./routes/enrollments')

dotenv.config({ path: path.resolve(__dirname, '../.env') })

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api/students', studentRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/enrollments', enrollmentRoutes)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  })
})

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from the root .env file.')
  }

  await mongoose.connect(process.env.MONGODB_URI)

  // Create the collections and indexes from the schemas during startup.
  await Promise.all([Student.init(), Course.init(), Enrollment.init()])

  console.log('Connected to MongoDB.')
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
  })
}
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  console.error('Request error:', error)
  res.status(500).json({ error: 'Internal server error.' })
})

startServer().catch((error) => {
  console.error('Unable to start the server:', error.message)
  process.exit(1)
})