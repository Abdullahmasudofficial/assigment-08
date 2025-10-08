import React from 'react';
import Home from '../Pages/Home';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';
import Nav from '../Component/Nav';

const MainLayouts = () => {
    return (
        <div className=' min-h-screen flex flex-col'>
            <Nav></Nav> 
           <div className=' flex-1'>
             <Outlet></Outlet>
           </div>
            <Footer></Footer>
            
        </div>
    );
};

export default MainLayouts;