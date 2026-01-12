import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                        <img
                            src="/logo.png"
                            alt="BookHub Logo"
                            className="w-10 h-10 object-contain"
                        />
                        <h1 className="text-2xl font-bold text-white tracking-wide">
                            BookHub
                        </h1>
                    </Link>
                    <ul className="flex gap-8 list-none items-center">
                        <li>
                            <Link
                                to="/"
                                className={`font-medium transition-colors duration-300 transform hover:scale-110 ${isActive("/") ? "text-yellow-300" : "text-white hover:text-yellow-300"
                                    }`}
                            >
                                HOME
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about"
                                className={`font-medium transition-colors duration-300 transform hover:scale-110 ${isActive("/about") ? "text-yellow-300" : "text-white hover:text-yellow-300"
                                    }`}
                            >
                                ABOUT
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                className={`font-medium transition-colors duration-300 transform hover:scale-110 ${isActive("/contact") ? "text-yellow-300" : "text-white hover:text-yellow-300"
                                    }`}
                            >
                                CONTACT
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
