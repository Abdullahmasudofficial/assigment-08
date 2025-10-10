import React from 'react';
import Logo from '../assets/logo.png'
import { NavLink } from 'react-router';
const Nav = () => {
    return (
        <div className=' border-b-2  bg-base-100 border-gray-100'>
            <div >
              <div className=" w-10/12 mx-auto navbar ">
  <div className=" navbar-start">

    <div className=' flex w-5 '>
        <img className=' w-full ' src={Logo} alt="" />
        <NavLink to='/home'><a className=" text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-bold">HERO.IO</a></NavLink>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
       <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/'>Home</NavLink>
        </li>
         <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/apps'>Apps</NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/installation'>Installation</NavLink>
        </li>

        
    </ul>
  </div>
  <div className="navbar-end ">

          <div className=" dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost z- md:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/'>Home</NavLink>
        </li>
         <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/apps'>Apps</NavLink>
        </li>
        <li>
          <NavLink className={({ isActive }) => isActive ? 'text-[#632EE3] font-bold underline' : 'text-gray-600'} to='/installation'>Installation</NavLink>
        </li>

        <li>
          <a className="btn hidden md:block pt-2 text-white bg-[linear-gradient(90deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)]">Contribute</a>
        </li>
        
        
      </ul>
    </div>

   <div className=''>
     <a className="btn hidden md:block pt-2 text-white bg-[linear-gradient(90deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)]">Contribute</a>
   </div>
  </div>
            </div>
            </div>
        </div>
    );
};

export default Nav;