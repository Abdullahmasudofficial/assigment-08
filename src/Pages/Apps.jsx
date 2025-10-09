import React, { useState } from 'react';
import useApps from '../Hooks/useCustomHook';
import SingleAppsData from '../Component/SingleAppsData';
import AppError from './AppError';

const Apps = () => {
    const {apps}=useApps()
    const [search,setSearch]=useState('')
    const rulsofSearch=search.trim().toLocaleLowerCase()
    const searchedApps=rulsofSearch? apps.filter(app =>app.title.toLocaleLowerCase().includes(rulsofSearch)):apps
    console.log(searchedApps)


    if(searchedApps === "nul") return <AppError></AppError>

    return (
        <div className='w-10/12 mx-auto'>

            <div className='my-5 text-center'>
                <h1 className='font-bold my-4 text-5xl'>Our All Applications</h1>
                <p className=' text-sm text-gray-600'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>


            <div className='my-2 flex justify-between items-center'>

                <h1 className=' font-bold'>Apps Found ({searchedApps.length})</h1>


               <label className='input'>
                 <input
                  value={search}
                  onChange={(e)=> setSearch(e.target.value)} placeholder='Search Apps' type="search" name="" id="" />
               </label>


            </div>



            
          <div  className='gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                { searchedApps.map((app)=> <SingleAppsData app={app}></SingleAppsData> ) }
            </div>
        </div>
    );
};

export default Apps;