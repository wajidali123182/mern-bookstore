import React, { useState, useEffect } from "react";
import Login from "./Login";
import Logout from "./logout";
import { useAuth } from "../context/AuthProvider";


function Navbar() {
    const { authUser, setAuthUser } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const [theme, setTheme] = useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    );
    const element = document.documentElement;
    useEffect(() => {
        if (theme === "dark") {
            element.classList.add("dark");
            localStorage.setItem("theme", "dark");
            document.body.classList.add("dark");
        } else {
            element.classList.remove("dark");
            localStorage.setItem("theme", "light");
            document.body.classList.remove("dark");
        }
    }, [theme]);
    const [sticky, setSticky] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = (
        <>
            <li>
                <a href="/" className="hover:text-indigo-500 text-lg transition duration-300">
                    Home
                </a>
            </li>
            <li>
                <a href="/course" className="hover:text-indigo-500 text-lg transition duration-300">
                    Course
                </a>
            </li>
            <li>
                <a href="/contact" className="hover:text-indigo-500 text-lg transition duration-300">
                    Contact
                </a>
            </li>
            <li>
                <a href="/about" className="hover:text-indigo-500 text-lg transition duration-300">
                    About
                </a>
            </li>
        </>
    );

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 bg-base-100 transition-all duration-300 ease-in-out ${sticky
                ? "shadow-md bg-base-200 backdrop-blur-md"
                : ""
                }`}
        >
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="text-2xl font-bold cursor-pointer">Book Store</div>

                    {/* Navbar End Section */}
                    <div className="flex items-center space-x-4 md:space-x-8">
                        {/* Desktop Menu - Hidden on Mobile */}
                        <div className="hidden md:flex">
                            <ul className="menu menu-horizontal space-x-6 font-medium p-0">
                                {navItems}
                            </ul>
                        </div>

                        {/* Search - Hidden on Mobile */}
                        <div className="hidden md:flex">
                            <label className="flex items-center border border-gray-300 px-3 py-1.5 rounded-full hover:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent transition-all duration-300">
                                <svg
                                    className="w-4 h-4 mr-2 opacity-60"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"
                                    />
                                </svg>
                                <input
                                    type="search"
                                    placeholder="Search"
                                    className="outline-none bg-transparent w-24 focus:w-40 transition-all duration-500"
                                />
                            </label>
                        </div>

                        {/* Theme Controller (Toggle) - ALWAYS VISIBLE (Mobile & Desktop) */}
                        <div className="flex items-center">
                            <label className="swap swap-rotate hover:text-indigo-500 transition-colors">
                                <input type="checkbox" className="theme-controller" value="dark" />
                                {/* sun icon */}
                                <svg
                                    className="swap-off fill-current w-7 h-7"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                                </svg>
                                {/* moon icon */}
                                <svg
                                    className="swap-on fill-current w-7 h-7"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                                </svg>
                            </label>
                        </div>


                        {
                            authUser ? (
                                <Logout />
                            ) : (
                                <div className="hidden md:flex">
                                    <button className="bg-black px-5 py-2 text-white rounded-md hover:bg-gray-800 cursor-pointer transition duration-300 font-medium"
                                        onClick={() => {
                                            document.getElementById('my_modal_3').showModal();
                                            // ensure the form resets when opened by locating its reset trigger (handled safely in hook but DOM can be force reset)
                                            const form = document.querySelector('#my_modal_3 form');
                                            if (form) form.reset();
                                        }}>
                                        Login
                                    </button>
                                    <Login />
                                </div>
                            )
                        }



                        {/* Mobile Menu Toggle Button */}
                        <div className="md:hidden">
                            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none flex items-center">
                                {isOpen ? (
                                    <svg
                                        className="w-6 h-6 transition-all duration-300 transform rotate-90"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="w-6 h-6 transition-all duration-300"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Shown when isOpen is true */}
            <div
                className={`md:hidden bg-base-100 px-4 pb-4 space-y-2 shadow-md transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-96 opacity-100 py-4 border-t" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="menu menu-vertical p-0 font-medium space-y-2">
                    {navItems}
                </ul>

                <button className="bg-black w-full py-2.5 text-white rounded-md hover:bg-gray-800 cursor-pointer transition font-medium">
                    Login
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
