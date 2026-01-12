const Book = require("../models/book.model");

const handleBookStoreController = async (req, res) => {
    try {
        const { BookName, Author, IssuerName, IssuerDate } = req.body;

        // Validate required fields
        if (!BookName || !Author || !IssuerName || !IssuerDate) {
            return res
                .status(400)
                .json({ Message: "All fields are required", Success: false });
        }

        // Sanitize inputs - trim whitespace
        const sanitizedData = {
            BookName: BookName.trim(),
            Author: Author.trim(),
            IssuerName: IssuerName.trim(),
            IssuerDate: IssuerDate.trim(),
        };

        // Validate that fields are not empty after trimming
        if (!sanitizedData.BookName || !sanitizedData.Author || !sanitizedData.IssuerName || !sanitizedData.IssuerDate) {
            return res
                .status(400)
                .json({ Message: "Fields cannot be empty or contain only whitespace", Success: false });
        }

        const bookAdd = await Book.create(sanitizedData);

        if (bookAdd) {
            return res.status(201).json({
                Message: "Book issued successfully!",
                Success: true,
                Id: bookAdd._id,
            });
        }
    } catch (error) {
        return res.status(500).json({ Message: error.message, Success: false });
    }
};

const handleGetAllBooks = async (req, res) => {
    try {
        const books = await Book.find({});
        return res.status(200).json({
            Message: "Books fetched successfully!",
            Success: true,
            Data: books,
        });
    } catch (error) {
        return res.status(500).json({ Message: error.message, Success: false });
    }
};

const handleDeleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate that ID is provided
        if (!id) {
            return res.status(400).json({
                Message: "Book ID is required",
                Success: false,
            });
        }

        // Validate MongoDB ObjectId format
        const mongoose = require("mongoose");
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                Message: "Invalid book ID format",
                Success: false,
            });
        }

        // Attempt to delete the book
        const deletedBook = await Book.findByIdAndDelete(id);

        // Check if book was found and deleted
        if (!deletedBook) {
            return res.status(404).json({
                Message: "Book not found or already deleted",
                Success: false,
            });
        }

        // Return success response with deleted book details
        return res.status(200).json({
            Message: "Book returned successfully!",
            Success: true,
            Data: {
                _id: deletedBook._id,
                BookName: deletedBook.BookName,
                Author: deletedBook.Author,
            },
        });
    } catch (error) {
        // Log error for debugging (in production, use proper logging)
        console.error("Error deleting book:", error);

        // Return appropriate error response
        return res.status(500).json({
            Message: "An error occurred while deleting the book",
            Success: false,
            Error: process.env.NODE_ENV === "development" ? error.message : undefined,
        });
    }
};

module.exports = {
    handleBookStoreController,
    handleGetAllBooks,
    handleDeleteBook,
};
