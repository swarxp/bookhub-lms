import React from "react";

const About = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
                    <div className="text-center mb-8">
                        <span className="text-6xl">📖</span>
                        <h1 className="text-4xl font-bold text-gray-800 mt-4 mb-2">
                            About BookHub
                        </h1>
                        <p className="text-gray-600">Your trusted library management solution</p>
                    </div>

                    <div className="space-y-6 text-gray-700">
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                <span>🎯</span> Our Mission
                            </h2>
                            <p className="leading-relaxed">
                                BookHub is designed to simplify library management for educational institutions,
                                community libraries, and book enthusiasts. We believe that efficient book tracking
                                should be accessible to everyone.
                            </p>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                <span>✨</span> Features
                            </h2>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Easy book issuing and tracking
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Quick book return process
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Real-time inventory management
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> User-friendly interface
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                <span>💡</span> Technology
                            </h2>
                            <p className="leading-relaxed">
                                Built with modern technologies including React, Node.js, Express, and MongoDB
                                to ensure a fast, reliable, and scalable experience.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
