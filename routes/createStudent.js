const express = require('express')
const { add } = require('../data/students')

const router = express.Router()

router.post('/', (req, res) => {
  const { name, marks } = req.body || {}
  if (typeof name !== 'string' || name.trim() === '' || typeof marks !== 'number') {
    return res.status(400).json({ error: 'Invalid body: name (string) and marks (number) are required' })
  }
  const created = add(name, marks)
  res.status(201).json(created)
})

module.exports = router