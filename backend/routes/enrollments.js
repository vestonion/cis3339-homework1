const express = require('express')
const Enrollment = require('../models/Enrollment')
const Student = require('../models/Student')
const Course = require('../models/Course')

const router = express.Router()

function handleRouteError(error, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({
      error: 'This student is already enrolled in that course.',
    })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  return next(error)
}

router.get('/', async (req, res, next) => {
  try {
    const courseId = req.query.courseId?.trim()

    if (!courseId) {
      return res.status(400).json({ error: 'Course ID is required.' })
    }

    const course = await Course.findOne({ courseId })

    if (!course) {
      return res.status(404).json({ error: 'Course not found.' })
    }

    const enrollments = await Enrollment.find({ course: course._id })
      .populate('student', 'studentId name phone zip')
      .populate('course', 'courseId courseName')
      .sort({ createdAt: 1 })

    return res.json(enrollments)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { studentId, courseId } = req.body

    if (
      typeof studentId !== 'string' ||
      !studentId.trim() ||
      typeof courseId !== 'string' ||
      !courseId.trim()
    ) {
      return res.status(400).json({
        error: 'Student ID and course ID are required.',
      })
    }

    const [student, course] = await Promise.all([
      Student.findOne({ studentId: studentId.trim() }),
      Course.findOne({ courseId: courseId.trim() }),
    ])

    if (!student) {
      return res.status(404).json({ error: 'Student not found.' })
    }

    if (!course) {
      return res.status(404).json({ error: 'Course not found.' })
    }

    const enrollment = await Enrollment.create({
      student: student._id,
      course: course._id,
    })

    await enrollment.populate([
      { path: 'student', select: 'studentId name phone zip' },
      { path: 'course', select: 'courseId courseName' },
    ])

    return res.status(201).json(enrollment)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

module.exports = router