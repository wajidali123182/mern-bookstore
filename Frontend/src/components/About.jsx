import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-28 pb-12 flex items-center justify-center px-4 max-w-screen-2xl container mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-4xl bg-base-100/60 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-16 border border-white/20 dark:border-gray-800"
                >
                    <div className="text-center space-y-6">
                        <motion.h1 
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 pb-4"
                        >
                            About Us
                        </motion.h1>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
                        >
                            Welcome to <span className="font-bold text-pink-500">BookStore</span>, your ultimate sanctuary for knowledge and imagination. We believe that reading is more than just a hobby—it's a journey into entirely new universes, discovering ideas that challenge us, and immersing ourselves in stories that shape our perspectives.
                        </motion.p>
                        
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="bg-base-200/50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-700 text-left mt-8 space-y-4 shadow-inner"
                        >
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <span className="text-violet-500">🌍</span> Our Mission
                            </h2>
                            <p className="text-base md:text-lg text-gray-500 dark:text-gray-400">
                                To make premium educational resources, incredible novels, and thrilling stories accessible to everyone. We want to empower millions of readers around the globe with literature that inspires them to learn, grow, and dream.
                            </p>
                        </motion.div>
                        
                        <motion.button 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0, duration: 0.5 }}
                            className="btn bg-gradient-to-r from-pink-500 to-violet-500 border-none text-white rounded-full px-10 py-3 shadow-lg hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300 text-lg mt-8"
                            onClick={() => window.history.back()}
                        >
                            Go Back
                        </motion.button>
                    </div>
                </motion.div>
            </div>
            <Footer />
        </>
    );
}

export default About;
