import React from 'react';
import errorImg from '../assets/App-Error.png'
import { NavLink } from 'react-router';

const AppError = () => {
    return (
        <div className=' flex items-center justify-center min-h-[60vh]'>
            <div className='  w-full flex flex-col justify-center items-center'>

                <img src={errorImg} alt="" />
                <h1 className=' mt-5 font-semibold text-5xl' >OPPS!! APP NOT FOUND</h1>
                <p className='text-gray-400 '>The App you are requesting is not found on our system.  please try another apps</p>

                <NavLink to="installation" ><a className="mt-5 btn px-7 py-3  text-white bg-[#632EE3]">Go Back!</a></NavLink>

            </div>
        </div>
    );
};

export default AppError;