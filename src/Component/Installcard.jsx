import React from 'react'
import demoimg from '../assets/demo-app (1).webp'
import { Download, Star } from 'lucide-react';

const Installcard = ({a,handleremoveFromLocalStorage}) => {
    return (
        <div className=''>
            <div className='bg-base-100 rounded my-3 gap-1 flex justify-between items-center px-4 py-2 '>
                    <div className=' flex items-center gap-3 '>
                <img className='rounded w-20' src={demoimg} alt="" />

                <div>
                    <h1 className='font-bold '>{a.title}</h1>
                    <div className='mt-2 flex gap-x-2'>
                        <div>
                            <p className='text-sm flex gap-1 text-[#00D390]'> <span><Download /></span> {a.downloads} </p>
                        </div>
                        <div>
                            <p className='font-bold text-sm flex gap-1 text-gray-400'> <span className='text-sm text-[#FF8811]'><Star /></span>  {a.size}</p>
                        </div>

                        
                    </div>
                </div>
                </div>

                    <button onClick={()=>handleremoveFromLocalStorage(a.id)} className='btn font-bold rounded text-white px-5 py-1 bg-[#00D390]'>Uninstall</button>
                </div>
        </div>
    );
};

export default Installcard;