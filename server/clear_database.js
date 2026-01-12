const mongoose = require("mongoose");
const Book = require("./models/book.model");
require("dotenv").config();

const clearDatabase = async () => {
    try {
        // Connect to database
        await mongoose.connect(
            process.env.MONGODB_URI || "mongodb://localhost:27017/library"
        );
        console.log("Connected to database");

        // Delete all books
        const result = await Book.deleteMany({});
        console.log(`✅ Successfully deleted ${result.deletedCount} book(s) from the database`);

        // Close connection
        await mongoose.connection.close();
        console.log("Database connection closed");
        process.exit(0);
    } catch (error) {
        console.error("❌ Error clearing database:", error);
        process.exit(1);
    }
};

clearDatabase();
