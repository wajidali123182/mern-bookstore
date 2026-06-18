import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

function Banner() {
    return (
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-20 items-center justify-between">
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-16 pr-0 md:pr-8"
            >
                <div className="space-y-8">
                    <h1 className="text-5xl font-extrabold leading-tight">
                        Hello, Welcome here to learn something{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
                            new everyday!!!
                        </span>
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-300">
                        Discover a world of imagination and knowledge. Dive deep into our extensive collection of books tailored just for you. Whether you're a curious learner or an avid reader, we have something to spark your journey.
                    </p>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <label className="input flex items-center gap-2 border-[1px] border-gray-300 dark:border-gray-600 rounded-full px-4 py-2 w-full sm:w-80 shadow-sm focus-within:ring-2 focus-within:ring-pink-400 transition-all">
                            <svg className="w-5 h-5 opacity-60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                            </svg>
                            <input type="email" placeholder="mail@site.com" className="grow bg-transparent outline-none" required />
                        </label>
                        <button className="btn bg-gradient-to-r from-pink-500 to-violet-500 border-none text-white rounded-full px-8 shadow-lg hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300">
                            Get Started
                        </button>
                    </motion.div>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="order-1 md:order-2 w-full md:w-1/2 flex justify-center"
            >
                <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} transitionSpeed={2000} className="w-full max-w-md">
                    <img 
                        src="/Banner.jpg" 
                        className="w-full h-auto object-cover rounded-3xl shadow-2xl dark:shadow-pink-500/20 drop-shadow-2xl" 
                        style={{ filter: "drop-shadow(0px 20px 30px rgba(236, 72, 153, 0.2))" }}
                        alt="Hero Banner" 
                    />
                </Tilt>
            </motion.div>
        </div>
    );
}

export default Banner;