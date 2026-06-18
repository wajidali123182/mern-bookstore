import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

function Course() {
    const [book, setBook] = useState([]);
    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get("http://localhost:4001/book");
                console.log(res.data);
                setBook(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        getBook();
    }, []);

    return (
        <>
            <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mt-28 items-center justify-center text-center"
                >
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                        We're delighted to have you{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
                             Here! :)
                        </span>
                    </h1>
                    <p className="mt-8 text-lg text-gray-500 dark:text-gray-300 max-w-3xl mx-auto">
                        Welcome to our premium collection of books. Whether you're looking for thrilling mysteries,
                        heartwarming stories, or educational insights, we have something special for every reader.
                        Explore our curated selection below and find your next favorite read today.
                    </p>
                    <Link to="/">
                        <button className="mt-8 bg-gradient-to-r from-pink-500 to-violet-500 text-white px-8 py-3 rounded-full hover:shadow-lg hover:shadow-pink-500/40 hover:-translate-y-1 transition-all duration-300 font-semibold tracking-wide">
                            Back to Home
                        </button>
                    </Link>
                </motion.div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-12">
                    {book.map((item) => (
                        <Cards key={item._id || item.id} item={item} />
                    ))}
                </div>
            </div>
        </>
    );
}

export default Course;