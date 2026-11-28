const express = require('express')
const Student = require('../models/Student')
const Enrollment = require('../models/Enrollment')

const router = express.Router()

function handleRouteError(error, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({ error: 'A student with that ID already exists.' })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  return next(error)
}

router.get('/', async (req, res, next) => {
  try {
    const name = req.query.name?.trim()

    if (req.query.name !== undefined) {
      if (!name) {
        return res.status(400).json({ error: 'Student name is required.' })
      }

      const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const student = await Student.findOne({
        name: new RegExp(`^${escapedName}$`, 'i'),
      })

      if (!student) {
        return res.status(404).json({ error: 'Student not found.' })
      }

      return res.json(student)
    }

    const students = await Student.find().sort({ name: 1 })
    return res.json(students)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { studentId, name, phone, zip } = req.body

    if (![studentId, name, phone, zip].every((value) => typeof value === 'string' && value.trim())) {
      return res.status(400).json({
        error: 'Student ID, name, phone, and ZIP code are required.',
      })
    }

    const student = await Student.create({ studentId, name, phone, zip })
    return res.status(201).json(student)
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

router.delete('/:studentId', async (req, res, next) => {
  try {
    const student = await Student.findOneAndDelete({
      studentId: req.params.studentId,
    })

    if (!student) {
      return res.status(404).json({ error: 'Student not found.' })
    }

    await Enrollment.deleteMany({ student: student._id })

    return res.json({
      message: 'Student deleted successfully.',
      student,
    })
  } catch (error) {
    return handleRouteError(error, res, next)
  }
})

module.exports = router