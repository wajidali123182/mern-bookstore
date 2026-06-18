import React from 'react'
import Navbar from './Navbar';
import Footer from './Footer';

const Contact = () => {
    return (
        <>
            <div className="">
                <Navbar />

                <div className="min-h-screen flex items-center justify-center">
                    <div className="card w-96 bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title text-2xl font-bold">Contact Us</h2>
                            <form action="">
                                <div className="form-control">
                                    <label className="label">
                                        <span>Name</span>
                                    </label>
                                    <br />
                                    <input type="text" placeholder="Enter your name" className="bg-gray-200 w-80 px-3 py-1  rounded-md outline-none" />

                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="py-1">Email</span>
                                    </label>
                                    <input type="text" placeholder="Enter your email" className="bg-gray-200 w-80 px-3 py-1  rounded-md outline-none" />
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="py-1">Message</span>
                                    </label>
                                    <textarea placeholder="Type your message" className="bg-gray-200 w-80 px-3 py-1  rounded-md outline-none"></textarea>
                                </div>
                            </form>


                            <div className="card-actions">
                                <button className="btn btn-primary">Submit</button>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>

    )
}

export default Contact;