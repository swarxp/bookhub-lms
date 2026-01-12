const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        BookName: {
            type: String,
            required: true,
        },
        Author: {
            type: String,
            required: true,
        },
        IssuerName: {
            type: String,
            required: true,
        },
        IssuerDate: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
