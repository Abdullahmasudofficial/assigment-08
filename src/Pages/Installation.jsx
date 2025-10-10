import { Download, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import Installcard from '../Component/installcard';

const Installation = () => {
    const [installation ,setInstallation]=useState([])
    const [sort,setSort]=useState('none')
    useEffect(()=>{
        const savedappsInLocalstorage=JSON.parse(localStorage.getItem('installation'))

        if(savedappsInLocalstorage) setInstallation(savedappsInLocalstorage)

         

    },[])


    const sortedFunction=(()=>{
        if(sort === "low-to-high"){
             return[...installation].sort((a,b)=> a.size -b.size)
        }else if(sort ==="high-to-low"){
             return[...installation].sort((a,b)=> b.size -a.size)
        }

        else{
            return installation
        }
    })()



        const handleremoveFromLocalStorage= id=>{
        const data=JSON.parse(localStorage.getItem('installation'))
       let newData=data.filter(d=> d.id !== id)

       
       setInstallation(newData)   


        localStorage.setItem('installation',JSON.stringify(newData))

    }


    return (
        <div className=' w-10/12 mx-auto'>



             <div className='my-5 text-center'>
                <h1 className='font-bold my-4 text-5xl'>Your Installed Apps</h1>
                <p className=' text-sm text-gray-600'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>


            <div className='my-2 flex justify-between items-center'>

                <h1 className=' font-bold'>({installation.length}) Apps Found </h1>




               <label className='select select-bordered' >

                <select  className=''
               value={sort}
               onChange={e=>setSort(e.target.value)} name="" id="">

                <option value="none">Sort By Size</option>
                <option value="low-to-high"> Low To High</option>
                <option value="high-to-low">High To Low</option>

               </select>

               </label>


            </div>












                {
                    sortedFunction.map(a => <Installcard key={a.id} handleremoveFromLocalStorage={handleremoveFromLocalStorage}  a={a}></Installcard> )
                }
        </div>
    );
};

export default Installation;