const express = require('express')
const Course = require('../models/Course')
const Enrollment = require('../models/Enrollment')

const router = express.Router()

function handleRouteError(error, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({ error: 'A course with that ID already exists.' })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  return next(error)
}

router.get('/', async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ courseId: 1 })
    return res.json(courses)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { courseId, courseName } = req.body

    if (![courseId, courseName].every(
      (value) => typeof value === 'string' && value.trim()
    )) {
      return res.status(400).json({
        error: 'Course ID and course name are required.',
      })
    }

    const course = await Course.create({ courseId, courseName })
    return res.status(201).json(course)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

router.delete('/:courseId', async (req, res, next) => {
  try {
    const course = await Course.findOneAndDelete({
      courseId: req.params.courseId,
    })

    if (!course) {
      return res.status(404).json({ error: 'Course not found.' })
    }

    await Enrollment.deleteMany({ course: course._id })

    return res.json({
      message: 'Course deleted successfully.',
      course,
    })
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

module.exports = router