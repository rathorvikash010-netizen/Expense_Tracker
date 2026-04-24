const router = require('express').Router()
const auth = require('../middleware/auth')
const Transaction = require('../models/Transaction')

// All routes protected
router.use(auth)

// GET /api/transactions
router.get('/', async (req, res) => {
  try {
    const txns = await Transaction.find({ user: req.userId }).sort({ date: -1, createdAt: -1 })
    res.json(txns)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

// POST /api/transactions
router.post('/', async (req, res) => {
  try {
    const { title, amount, category, date } = req.body
    if (!title || amount === undefined || !category || !date)
      return res.status(400).json({ message: 'All fields required' })

    const txn = await Transaction.create({ user: req.userId, title, amount, category, date })
    res.status(201).json(txn)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE /api/transactions/:id
router.delete('/:id', async (req, res) => {
  try {
    const txn = await Transaction.findOne({ _id: req.params.id, user: req.userId })
    if (!txn) return res.status(404).json({ message: 'Not found' })
    await txn.deleteOne()
    res.json({ message: 'Deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
