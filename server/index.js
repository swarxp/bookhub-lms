const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bookRouter = require("./routes/book.routes");
const databaseConnection = require("./database");

// Database connection
databaseConnection();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Hello World, How are you?");
});

// Book routes
app.use("/book", bookRouter);

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
