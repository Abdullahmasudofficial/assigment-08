import React from 'react';
import Nav from '../Component/Nav';
import HeroArea from '../Component/HeroArea';
import SingleAppsData from '../Component/SingleAppsData';
import useApps from '../Hooks/useCustomHook';
import { NavLink } from 'react-router';
import Spinner from '../Component/Spinner';

const Home = () => {
const {apps,loading}=useApps() //,error
console.log(apps)
const DisplayApps=apps.slice(0-8)
    
    return (
        <div>

            <HeroArea></HeroArea> 
            


             <div className='my-5 text-center'>
                <h1 className='font-bold my-4 text-5xl'>Trending Apps</h1>
                <p className=' text-sm text-gray-600'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>



            {
                loading? <Spinner /> :
                <div  className='gap-5 w-10/12 mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {
                DisplayApps.map((app)=> <SingleAppsData app={app}></SingleAppsData> )
            }
            </div>
            }

            
            <div className='flex items-center justify-center text-center my-5   '>
                 <button className='text-white  px-10 btn bg-[linear-gradient(90deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)]' > <NavLink to='/apps'>Show All</NavLink> </button>
            </div>
        </div>
    );
};

export default Home;