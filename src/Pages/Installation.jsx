import { Download, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import Installcard from '../Component/installcard';

const Installation = () => {
    const [installation ,setInstallation]=useState([])
    //  const {title}=installation  
    useEffect(()=>{
        const savedappsInLocalstorage=JSON.parse(localStorage.getItem('installation'))

        if(savedappsInLocalstorage) setInstallation(savedappsInLocalstorage)

         

    },[])
    return (
        <div className=' w-10/12 mx-auto'>



             <div className='my-5 text-center'>
                <h1 className='font-bold my-4 text-5xl'>Your Installed Apps</h1>
                <p className=' text-sm text-gray-600'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>


            <div className='my-2 flex justify-between items-center'>

                <h1 className=' font-bold'>Apps Found ({installation.length})</h1>


               <button >sort</button>

            </div>












                {
                    installation.map(a => <Installcard a={a}></Installcard> )
                }
        </div>
    );
};

export default Installation;