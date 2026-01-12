const express = require("express");
const {
    handleBookStoreController,
    handleGetAllBooks,
    handleDeleteBook,
} = require("../controllers/book.controller");

const router = express.Router();

router.post("/addbook", handleBookStoreController);
router.get("/getbooks", handleGetAllBooks);
router.delete("/deletebook/:id", handleDeleteBook);

module.exports = router;
