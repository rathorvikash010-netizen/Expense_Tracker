const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:    { type: String, required: true, trim: true },
  amount:   { type: Number, required: true },
  category: { type: String, required: true, enum: ['Food','Travel','Bills','Salary','Shopping','Other'] },
  date:     { type: String, required: true },
}, { timestamps: true })

module.exports = mongoose.model('Transaction', transactionSchema)
