const { connectDB, mongoose } = require('./db');
const { Book } = require('./models/books');

async function run() {
  try {
    // Connect to MongoDB
    await connectDB();

    const sampleBooks = [
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        genre: "Programming",
        published_year: 2008,
        price: 35.99,
        in_stock: true,
        pages: 464,
        publisher: "Prentice Hall"
      },
      {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        genre: "Programming",
        published_year: 1999,
        price: 42.5,
        in_stock: true,
        pages: 352,
        publisher: "Addison-Wesley"
      },
      {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self-help",
        published_year: 2018,
        price: 25.0,
        in_stock: true,
        pages: 320,
        publisher: "Penguin"
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        published_year: 1988,
        price: 15.5,
        in_stock: false,
        pages: 208,
        publisher: "HarperCollins"
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        genre: "Self-help",
        published_year: 2016,
        price: 29.9,
        in_stock: true,
        pages: 304,
        publisher: "Grand Central Publishing"
      },
      {
        title: "The Clean Coder",
        author: "Robert C. Martin",
        genre: "Programming",
        published_year: 2011,
        price: 39.99,
        in_stock: true,
        pages: 256,
        publisher: "Prentice Hall"
      },
      {
        title: "1984",
        author: "George Orwell",
        genre: "Fiction",
        published_year: 1949,
        price: 18.0,
        in_stock: true,
        pages: 328,
        publisher: "Secker & Warburg"
      },
      {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        genre: "History",
        published_year: 2011,
        price: 27.5,
        in_stock: true,
        pages: 498,
        publisher: "Harper"
      },
      {
        title: "Educated",
        author: "Tara Westover",
        genre: "Memoir",
        published_year: 2018,
        price: 22.0,
        in_stock: true,
        pages: 352,
        publisher: "Random House"
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: "Fantasy",
        published_year: 1937,
        price: 20.0,
        in_stock: false,
        pages: 310,
        publisher: "George Allen & Unwin"
      }
    ];

    await Book.insertMany(sampleBooks);
    console.log("✅ Books inserted successfully!");
  } catch (err) {
    console.error("❌ Error inserting books:", err);
  } finally {
    await mongoose.disconnect();
  }
}

run();
