import React from 'react';
import error404 from '../assets/error-404.png'
import { NavLink } from 'react-router';

const ErrorPages = () => {
    return (
<div className=' flex items-center justify-center min-h-screen'>
            <div className='gap-4  w-full flex flex-col justify-center items-center'>

                <img src={error404} alt="" />
                <h1 className='font-semibold text-5xl' >Oops, page not found!</h1>
                <p className='text-gray-500 '>The page you are looking for is not available</p>

                <NavLink to="/home"><a className="btn px-7 py-3  text-white bg-[#632EE3]">Go Back!</a></NavLink>

            </div>
        </div>
    );
};

export default ErrorPages;