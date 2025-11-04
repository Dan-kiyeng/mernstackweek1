// models/books.js
const mongoose = require('mongoose');

// Define the schema for the books collection
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  genre: {
    type: String,
    required: true,
    trim: true
  },
  published_year: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  in_stock: {
    type: Boolean,
    default: true
  },
  pages: {
    type: Number,
    required: true,
    min: 1
  },
  publisher: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

// Create the model
const Book = mongoose.model('Book', bookSchema);

// ✅ Export as an object (matches your other imports)
module.exports = { Book };
