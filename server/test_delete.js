const axios = require("axios");

const API_URL = "http://localhost:8000";

async function testDeleteFunctionality() {
    try {
        console.log("🔍 Testing Delete Functionality\n");

        // Step 1: Add a test book
        console.log("1️⃣ Adding a test book...");
        const addResponse = await axios.post(`${API_URL}/book/addbook`, {
            BookName: "Test Book for Delete",
            Author: "Test Author",
            IssuerName: "Test User",
            IssuerDate: "2026-01-12"
        });
        console.log("✅ Book added:", addResponse.data);
        const bookId = addResponse.data.Id;
        console.log("📌 Book ID:", bookId);

        // Step 2: Get all books to verify it was added
        console.log("\n2️⃣ Fetching all books...");
        const getBooksResponse = await axios.get(`${API_URL}/book/getbooks`);
        console.log("✅ Books fetched:", getBooksResponse.data.Data.length, "books");

        // Step 3: Try to delete the book
        console.log("\n3️⃣ Attempting to delete the book...");
        console.log("DELETE URL:", `${API_URL}/book/deletebook/${bookId}`);
        const deleteResponse = await axios.delete(`${API_URL}/book/deletebook/${bookId}`);
        console.log("✅ Delete response:", JSON.stringify(deleteResponse.data, null, 2));

        // Step 4: Verify the book was deleted
        console.log("\n4️⃣ Verifying deletion...");
        const verifyResponse = await axios.get(`${API_URL}/book/getbooks`);
        const bookStillExists = verifyResponse.data.Data.find(book => book._id === bookId);

        if (bookStillExists) {
            console.log("❌ FAILED: Book still exists in database!");
        } else {
            console.log("✅ SUCCESS: Book was successfully deleted!");
        }

        console.log("\n📊 Final book count:", verifyResponse.data.Data.length);

    } catch (error) {
        console.error("\n❌ Error during test:");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        } else {
            console.error("Message:", error.message);
        }
    }
}

testDeleteFunctionality();
