// models/Book.js
const mongoose = require('mongoose');

const BorrowerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  issuedAt: { type: Date, default: Date.now }
}, { _id: false });

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  isbn: { type: String, index: true },
  description: { type: String },
  totalCopies: { type: Number, default: 1, min: 0 },
  availableCopies: { type: Number, default: 1, min: 0 },
  // We'll track individual borrow entries in an array
  borrowers: [{
    borrower: BorrowerSchema,
    dueDate: { type: Date },
    returned: { type: Boolean, default: false },
    returnedAt: { type: Date }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

BookSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Book', BookSchema);

