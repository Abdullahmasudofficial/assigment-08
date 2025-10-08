import React from 'react';
import { useParams } from 'react-router';
import useApps from '../Hooks/useCustomHook';
// import downloadImg from '../assets/icon-downloads.png'
// import strImg from '../assets/icon-ratings.png'
// import likedImg from '../assets/icon-review.png'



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
    const {apps,loading,error}=useApps()
    const app=apps.find((a)=>String(a.id) === id)
    console.log(app)
    return (

       <p>{app.drescription}</p>

       
        // <div>
        //     <div className='flex'>
        //         <div className=' max-w-80 max-h-80'>
        //             <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />

                   
        //         </div>
        //         <div>
        //             <div>
        //                 <h1 className=' font-bold  text-3xl'></h1>
        //                 <p className=' text-sm text-gray-600'>Developed by <span className='text-[#632EE3]'>{app.companyName}</span></p>
        //             </div>
        //             <div  >
        //                 <div className=' flex itemc'>
        //                     <div>
        //                         <img className=' w-6' src={app.downloadImg} alt="" />
        //                         <p className='text-gray-600 text-sm '>Downloads</p>
        //                          <p className='font-bold text-4xl'>{app.downloads}</p>
        //                     </div>
        //                     <div>
        //                         <img className=' w-6' src={app.strImg} alt="" />
        //                         <p className='text-gray-600 text-sm '>Average Ratings</p>
        //                          <p className='font-bold text-4xl'>{app.ratingAvg}</p>
        //                     </div>
        //                     <div>
        //                         <img className=' w-6' src={app.likedImg} alt="" />
        //                         <p className='text-gray-600 text-sm '>Total Reviews</p>
        //                          <p className='font-bold text-4xl'>{app.reviews}</p>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>


    )
};

export default Drescription;