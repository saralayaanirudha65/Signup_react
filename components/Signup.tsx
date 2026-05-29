"use client"
import React from 'react'
import Link from 'next/link'
import { useState } from 'react';
import axios from 'axios';

const Signup = () => {

    const [formData, setFormData] = useState({

        email: "",
        password: "",
        cpassword: ""
    })

    const [error,setError] = useState("");

    const handlesubmit = async () => {
        if(!formData.email || !formData.password || !formData.cpassword)
        {
            setError("All Fields Mandatory")
            return;
        }
        if (formData.password !== formData.cpassword)
        {
            setError("Password doesnt match")
            return;
        }
        try {

            const res= await axios.post('/api/signup', formData);
            if (res.status === 201)
            {
                setError("User Registered successfully")
            }
            
        } catch (error) {
            if (axios.isAxiosError(error))
            {
                setError(error.response?.data?.message || "something went wrong")
            }
            
        }

    }

    return (
        <>
            <section className="text-gray-600 body-font relative lg:justify-self-center md:justify-self-center">

                <div className="container  py-55 mx-auto flex    md:px-40">
                    <div className="lg:w-fit md:w-fit bg-gray-200 rounded-lg p-9 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10 shadow-md">
                        <h2 className="text-gray-900 text-3xl text-center mb-6 font-medium title-font">Signup</h2>
                        <span>
                            {error && <p className='text-red-500'>{error}</p>}
                        </span>
                        <div className="relative mb-4">
                            <label className="leading-7 text-sm text-gray-600">Email</label>
                            <input onChange={(e) => setFormData({ ...formData, email: e.target.value })} value={formData.email} type="email" id="email" name="email" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                        </div>
                        <div className="relative mb-4">
                            <label className="leading-7 text-sm text-gray-600">Password</label>
                            <input onChange={(e) => setFormData({ ...formData, password: e.target.value })} value={formData.password} type="password" id="password" name="password" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                        </div>
                        <div className="relative mb-10">
                            <label className="leading-7 text-sm text-gray-600">Confirm Password</label>
                            <input onChange={(e) => setFormData({ ...formData, cpassword: e.target.value })} value={formData.cpassword} type="password" id="cpassword" name="cpassword" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
                        </div>
                        <button onClick={handlesubmit} className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Signup</button>
                        <p className='mt-5'>Already have account?</p><Link className='text-blue-500' href={'/login'}>click here</Link>

                    </div>
                </div>
            </section>

        </>
    )
}

export default Signup