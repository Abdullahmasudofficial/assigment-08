import React from 'react';
import Nav from '../Component/Nav';
import HeroArea from '../Component/HeroArea';
import { NavLink, useLoaderData } from 'react-router';
import SingleAppsData from '../Component/SingleAppsData';
import useApps from '../Hooks/useCustomHook';

const Home = () => {
const {apps,loading,error}=useApps()
console.log(apps)
const DisplayApps=apps.slice(0-8)
    
    return (
        <div>
            <HeroArea></HeroArea>
            <div  className='gap-5 w-10/12 mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {
                DisplayApps.map((app)=> <SingleAppsData app={app}></SingleAppsData> )
            }
            </div>

            
            <div className='flex items-center justify-center text-center my-5   '>
                 <button className='text-white  px-10 btn bg-[#632EE3]' > <NavLink to='/apps'>Show All</NavLink> </button>
            </div>
        </div>
    );
};

export default Home;