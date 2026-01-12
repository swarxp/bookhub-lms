import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const Home = () => {
    const [formData, setFormData] = useState({
        BookName: "",
        Author: "",
        IssuerName: "",
        IssuerDate: "",
    });
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: "", type: "" });

    // Show notification helper
    const showNotification = (message, type = "success") => {
        setNotification({ show: true, message, type });
        setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
    };

    // Fetch all books on component mount
    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/book/getbooks`);
            if (response.data.Success) {
                setBooks(response.data.Data);
            }
        } catch (error) {
            console.error("Error fetching books:", error);
            showNotification("Failed to fetch books. Please check your connection.", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const response = await axios.post(
                `${API_URL}/book/addbook`,
                formData
            );
            if (response.data.Success) {
                showNotification(response.data.Message, "success");
                setFormData({
                    BookName: "",
                    Author: "",
                    IssuerName: "",
                    IssuerDate: "",
                });
                fetchBooks(); // Refresh the list
            }
        } catch (error) {
            console.error("Error adding book:", error);
            showNotification("Failed to issue book. Please try again.", "error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to return this book?")) {
            try {
                const response = await axios.delete(
                    `${API_URL}/book/deletebook/${id}`
                );
                if (response.data.Success) {
                    showNotification(response.data.Message, "success");
                    fetchBooks(); // Refresh the list
                }
            } catch (error) {
                console.error("Error deleting book:", error);
                showNotification("Failed to return book. Please try again.", "error");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
            {/* Notification Toast */}
            {notification.show && (
                <div className={`fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 flex items-center gap-3 ${notification.type === "success"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}>
                    <span className="text-xl">{notification.type === "success" ? "✅" : "❌"}</span>
                    {notification.message}
                </div>
            )}

            <div className="max-w-7xl mx-auto">
                {/* Page Title */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        📚 Library Management System
                    </h1>
                    <p className="text-gray-600">Track and manage book issues efficiently</p>
                </div>

                {/* Issue Book Form */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 transform transition-all duration-300 hover:shadow-2xl">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                        <span className="text-3xl">➕</span> Issue New Book
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Book Name
                                </label>
                                <input
                                    type="text"
                                    name="BookName"
                                    value={formData.BookName}
                                    onChange={handleChange}
                                    placeholder="Enter book name"
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none shadow-sm hover:border-gray-400"
                                    required
                                    title="Enter the name of the book"
                                />
                            </div>
                            <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Author
                                </label>
                                <input
                                    type="text"
                                    name="Author"
                                    value={formData.Author}
                                    onChange={handleChange}
                                    placeholder="Enter author name"
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none shadow-sm hover:border-gray-400"
                                    required
                                    title="Enter the author's name"
                                />
                            </div>
                            <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Issuer Name
                                </label>
                                <input
                                    type="text"
                                    name="IssuerName"
                                    value={formData.IssuerName}
                                    onChange={handleChange}
                                    placeholder="Enter issuer name"
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none shadow-sm hover:border-gray-400"
                                    required
                                    title="Enter the name of the person borrowing the book"
                                />
                            </div>
                            <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Issue Date
                                </label>
                                <input
                                    type="date"
                                    name="IssuerDate"
                                    value={formData.IssuerDate}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none shadow-sm hover:border-gray-400"
                                    required
                                    title="Select the issue date"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={submitting}
                            className={`mt-6 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:from-green-600 hover:to-green-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 ${submitting ? "opacity-70 cursor-not-allowed" : ""
                                }`}
                            title="Click to issue the book"
                        >
                            {submitting ? (
                                <>
                                    <span className="animate-spin">⏳</span> Issuing...
                                </>
                            ) : (
                                <>
                                    <span className="text-xl">📖</span> Issue Book
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Books Table */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4">
                        <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                            <span className="text-3xl">📋</span> Issued Books
                        </h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Book Name
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Author
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Issuer Name
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Issue Date
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                            <div className="flex flex-col items-center gap-2">
                                                <span className="text-5xl animate-bounce">⏳</span>
                                                <p className="text-lg">Loading books...</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : books.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                            <div className="flex flex-col items-center gap-2">
                                                <span className="text-5xl">📚</span>
                                                <p className="text-lg">No books issued yet</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    books.map((book, index) => (
                                        <tr
                                            key={book._id}
                                            className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                                } hover:bg-blue-50 transition-colors duration-200`}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {book.BookName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {book.Author}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {book.IssuerName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {book.IssuerDate}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <button
                                                    onClick={() => handleDelete(book._id)}
                                                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-medium shadow-md hover:from-red-600 hover:to-red-700 hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
                                                    title="Click to return this book"
                                                >
                                                    <span>🔙</span> Return
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Stats Footer */}
                <div className="mt-8 text-center">
                    <p className="text-gray-600 text-sm">
                        Total Books Issued: <span className="font-bold text-blue-600">{books.length}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;
