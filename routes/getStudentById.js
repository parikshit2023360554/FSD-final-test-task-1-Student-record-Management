const express = require('express')
const { findById } = require('../data/students')

const router = express.Router()

router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid id' })
  }
  const student = findById(id)
  if (!student) {
    return res.status(404).json({ error: 'Not found' })
  }
  res.json(student)
})

module.exports = router