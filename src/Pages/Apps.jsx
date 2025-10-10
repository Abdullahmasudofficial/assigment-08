import React, { useEffect, useState } from 'react';
import useApps from '../Hooks/useCustomHook';
import SingleAppsData from '../Component/SingleAppsData';
import AppError from './AppError';
import Spinner from '../Component/Spinner';


const Apps = () => {
    const {apps,loading}=useApps()
    const [search,setSearch]=useState('')
    const [spinner,setspinner]=useState(false)
    const rulsofSearch=search.trim().toLocaleLowerCase()
    const searchedApps=rulsofSearch? apps.filter(app =>app.title.toLocaleLowerCase().includes(rulsofSearch)):apps
    console.log(searchedApps)


    useEffect(()=>{
        setspinner(true)
        const customSpinnertime=setTimeout(() => {
            setspinner(false)
            
        }, 500);

        return()=> clearTimeout(customSpinnertime)
    },[search])

    return (
        <div className='w-10/12 mx-auto'>


            <div className='my-5 text-center'>
                <h1 className='font-bold my-4 text-5xl'>Our All Applications</h1>
                <p className=' text-sm text-gray-600'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>


            <div className='my-5 flex justify-between items-center'>

                <h1 className=' font-bold'> ( {searchedApps.length} ) Apps Found</h1>


               <label className='input'>
                 <input
                  value={search}
                  onChange={(e)=> setSearch(e.target.value)} placeholder='Search Apps' type="search" name="" id="" />
               </label>


            </div>


            {loading || spinner? <Spinner />:

            searchedApps.length===0?  (<AppError></AppError>):


            
           ( <div  className='gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {searchedApps.map((app)=> <SingleAppsData key={app.id} app={app}></SingleAppsData> ) }
            </div>)
            
            
            
            
            }



            
          
        </div>
    );
};

export default Apps;