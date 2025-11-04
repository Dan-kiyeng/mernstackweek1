// queries.js
const { connectDB, mongoose } = require('./db');
const { Book } = require('./models/books'); // ✅ Destructured correctly

async function runQueries() {
  try {
    // Connect to MongoDB
    await connectDB();

    // 1. Find all books
    const allBooks = await Book.find();
    console.log("📚 All Books:", allBooks);

    // 2. Find books by a specific author
    const authorBooks = await Book.find({ author: "George Orwell" });
    console.log("👨‍💻 Books by George Orwell:", authorBooks);

    // 3. Find books with price less than 20
    const cheapBooks = await Book.find({ price: { $lt: 20 } });
    console.log("💸 Books cheaper than $20:", cheapBooks);

    // 4. Find books published after 2010
    const recentBooks = await Book.find({ published_year: { $gt: 2010 } });
    console.log("📅 Books published after 2010:", recentBooks);

    // 5. Sort books by published year descending
    const sortedBooks = await Book.find().sort({ published_year: -1 });
    console.log("🔢 Books sorted by published year:", sortedBooks);

    // 6. Find all books in stock
    const availableBooks = await Book.find({ in_stock: true });
    console.log("✅ Books in stock:", availableBooks);

    // 7. Count total number of books
    const totalBooks = await Book.countDocuments();
    console.log("📊 Total number of books:", totalBooks);

    // 8. Update one book's price
    const updatedBook = await Book.updateOne(
      { title: "1984" },
      { $set: { price: 25 } }
    );
    console.log("🛠️ Updated Book:", updatedBook);

    // 9. Delete a book by title
    const deletedBook = await Book.deleteOne({ title: "The Great Gatsby" });
    console.log("🗑️ Deleted Book:", deletedBook);

  } catch (err) {
    console.error("❌ Error executing queries:", err);
  } finally {
    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected");
  }
}

runQueries();
