const mongoose = require("mongoose");
require("dotenv").config();

const databaseConnection = async () => {
    mongoose
        .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/library")
        .then(() => {
            console.log("Database connected successfully!");
        })
        .catch((err) => {
            console.log("Database connection failed", err);
        });
};

module.exports = databaseConnection;
