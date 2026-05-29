import React from 'react'
import Link from 'next/link'


const Login = () => {
  return (
    <>
            <section className="text-gray-600 body-font lg:justify-self-center md:justify-self-center ">
                
                <div className="container  py-65 mx-auto flex  lg:flex lg:items-center lg:h-screen md:px-40">
                    <div className="lg:w-fit md:w-fit bg-gray-200 rounded-lg p-10 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10 shadow-md">
                        <h2 className="text-gray-900 text-3xl text-center mb-6 font-medium title-font">Login</h2>
                        <div className="relative mb-4">
                            <label className="leading-7 text-sm text-gray-600">Email</label>
                            <input type="email" id="email" name="email" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
                        </div>
                        <div className="relative mb-8">
                            <label className="leading-7 text-sm text-gray-600">Password</label>
                            <input type="password" id="password" name="password" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
                        </div>
                        
                        <button className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Login</button>
                        <p className='mt-5'>Create Account?</p><Link className='text-blue-500' href={'/'}>click here</Link>
                        
                    </div>
                </div>
            </section>

        </>
  )
}

export default Login