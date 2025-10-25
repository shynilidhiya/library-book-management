// routes/admin.js
const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// Add a new book
// POST /admin/books
router.post('/books', async (req, res) => {
  try {
    const { title, author, isbn, description, totalCopies } = req.body;
    const book = new Book({
      title,
      author,
      isbn,
      description,
      totalCopies: totalCopies || 1,
      availableCopies: totalCopies || 1
    });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit book details
// PUT /admin/books/:id
router.put('/books/:id', async (req, res) => {
  try {
    const updates = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    // If totalCopies changes, adjust availableCopies accordingly (keep outstanding loans)
    if (updates.totalCopies !== undefined) {
      const borrowedCount = book.totalCopies - book.availableCopies;
      if (updates.totalCopies < borrowedCount) {
        return res.status(400).json({ error: 'totalCopies cannot be less than currently borrowed copies' });
      }
      book.availableCopies = updates.totalCopies - borrowedCount;
      book.totalCopies = updates.totalCopies;
      delete updates.availableCopies;
      delete updates.totalCopies; // handled manually
    }

    Object.assign(book, updates);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: list all books
// GET /admin/books
router.get('/books', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

