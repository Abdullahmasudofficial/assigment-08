import React from 'react';
import { NavLink, useParams } from 'react-router';
import useApps from '../Hooks/useCustomHook';
import downloadImg from '../assets/icon-downloads.png'
import strImg from '../assets/icon-ratings.png'
import likedImg from '../assets/icon-review.png'



// {
//     "image": "https://www.flaticon.com/free-icon/mobile-app_1085828",
//     "title": "TaskFlow",
//     "companyName": "FlowSoft LLC",
//     "id": 2,
//     "description": "Organize your day with smart task suggestions.",
//     "size": 30,
//     "reviews": 2100,
//     "ratingAvg": 4.3,
//     "downloads": 800000,
//     "ratings": 
        
// }

const Drescription = () => {
    const {id}=useParams()
    const {apps,loading}=useApps() //error
    const app=apps.find((a)=>String(a.id) === id)
    if(loading) return <p>loading......</p>


    const handleLocalStorage=()=>{
        const data=JSON.parse(localStorage.getItem('installation'))
       let newData=[]

        if(data){
           newData=[...data,app]
          
        } else{
            newData.push(app)
        }


        localStorage.setItem('installation',JSON.stringify(newData))

    }





    const {title,companyName,reviews,ratingAvg,downloads,size}=app || {} 
    
    return (
        <div className='w-10/12 mx-auto mt-7'>
            <div className='flex gap-x-6'>
                <div className='h-[350px]  w-[350px]'>
                    <img className=' rounded'  src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                </div>
                <div>
                    <div>
                        <h1 className=' font-bold  text-3xl'>{title}</h1>
                        <p className=' text-sm text-gray-600'>Developed by <span className='text-[#632EE3]'>{companyName}</span></p>
                    </div>
                    <div className='flex flex-col  '  >
                        <div className='mt-3  gap-x-4  flex'>
                            <div>
                                <img className=' w-6' src={downloadImg} alt="" />
                                <p className='text-gray-600 text-sm '>Downloads</p>
                                 <p className='font-bold text-3xl'>{downloads}</p>
                            </div>
                            <div >
                                <img className=' w-6' src={strImg} alt="" />
                                <p className='text-gray-600 text-sm '>Average Ratings</p>
                                 <p className='font-bold text-3xl'>{ratingAvg}</p>
                            </div>
                            <div>
                                <img className=' w-6' src={likedImg} alt="" />
                                <p className='text-gray-600 text-sm '>Total Reviews</p>
                                 <p className='font-bold text-3xl'>{reviews}</p>
                            </div>
                        </div>


                        <NavLink to='/installation'> <button onClick={handleLocalStorage} className=' mt-6 font-bold text-sm px-3 py-1 text-white rounded  bg-[#00D390]'>Install Now (<span>{size}</span> MB)</button></NavLink>  

                    </div>
                </div>
                 
            </div>
           
        </div>
    );
};

export default Drescription;