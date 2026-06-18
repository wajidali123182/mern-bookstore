import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

function Cards({ item }) {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-4 my-3 p-3"
        >
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={400} className="h-full">
                <div className="card h-full bg-base-100 w-full shadow-lg hover:shadow-2xl hover:shadow-pink-500/20 duration-300 dark:bg-slate-900 border border-gray-100 dark:border-gray-800 transition-all ease-in-out cursor-pointer overflow-hidden">
                    <figure className="h-56 overflow-hidden relative group">
                        <img
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            src={item.image || "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=1000"}
                            alt={item.name} 
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </figure>
                    <div className="card-body p-5">
                        <h2 className="card-title text-base sm:text-lg font-bold flex justify-between">
                            <span className="truncate">{item.name}</span>
                            <div className="badge badge-secondary shadow-sm shadow-pink-500/50 whitespace-nowrap">{item.category}</div>
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-2">{item.title}</p>
                        <div className="card-actions flex justify-between items-center mt-4">
                            <div className="badge badge-outline font-semibold text-lg py-3 px-4 border-gray-300 dark:border-gray-600">
                                ${item.price}
                            </div>
                            <button className="px-4 py-2 rounded-full border-[1px] border-pink-500 text-pink-500 font-medium hover:bg-gradient-to-r hover:from-pink-500 hover:to-violet-500 hover:border-transparent hover:text-white transition-all duration-300 shadow-sm hover:shadow-pink-500/40">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
}

export default Cards;