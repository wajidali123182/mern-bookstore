import React, { useEffect, useState } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";
import axios from "axios";
import { motion } from "framer-motion";

function Freebook() {
    const [book, setBook] = useState([]);
    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get("http://localhost:4001/book");
                const data = res.data.filter((data) => data.category === "Free").slice(0, 4);
                setBook(data);
                console.log(data);
            } catch (error) {
                console.log(error);
            }
        }
        getBook();
    }, []);

    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                },
            },
        ],
    };

    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-8 pb-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl font-bold pb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 w-fit">
                        Free Offered Courses
                    </h1>
                    <p className="text-gray-500 dark:text-gray-300 max-w-2xl text-lg">
                        Explore our completely free courses available for everyone to read. Elevate your knowledge today without spending a dime. Quality reading doesn't always come with a price tag!
                    </p>
                </motion.div>

                <div className="mt-8">
                    <Slider {...settings}>
                        {book.map((item) => (
                            <Cards item={item} key={item._id || item.id} />
                        ))}
                    </Slider>
                </div>
            </div>
        </>
    );

}

export default Freebook;
