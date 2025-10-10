import React, { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import useApps from '../Hooks/useCustomHook';
import downloadImg from '../assets/icon-downloads.png'
import strImg from '../assets/icon-ratings.png'
import likedImg from '../assets/icon-review.png'
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/dist/sweetalert2.min.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Drescription = () => {
    const {id}=useParams()
    const [disabled, setDisabled] = useState(false);
    const {apps,loading}=useApps() //error
    const app=apps.find((a)=>String(a.id) === id)
   

    
 useEffect(() => {
    if (!app) return;

    const installedApps = JSON.parse(localStorage.getItem('installation')) || [];
    const isInstalled = installedApps.find(a => a.id === app.id);

    if (isInstalled) {
        setDisabled(true);
    }
}, [app]);


 if(loading) return <div className=' text-center loader'></div>

    const handleLocalStorage=()=>{

        // toast('insttalled The Apps')

       

        
        const data=JSON.parse(localStorage.getItem('installation'))
       let newData=[]

        if(data){
            const alreadyInstalled=data.find(d=> d.id=== app.id)
           if( !alreadyInstalled){
            newData=[...data,app]
           }
           else{
            newData=[...data]
           }
          
        } else{
            newData.push(app)
        }


        localStorage.setItem('installation',JSON.stringify(newData))



 toast( <div> {app.title} is Installed</div>)
 setDisabled(true);

Swal.fire({
  title: "Good job!",
  text: "Installed the App!",
  icon: "success"
});
    }





    const {title,companyName,reviews,ratingAvg,downloads,size,description,image}=app || {}

    
    return (
        <div className='w-10/12 space-y-9 mx-auto mt-7'>
            <div className=' justify-normal items-center flex flex-col md:flex-row  gap-x-6'>
                <div className='bg-white rounded-xl h-[250px]  w-[250px]'>
                    <img className='  p-3 '  src={image} alt="" />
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


                         <button onClick={handleLocalStorage} disabled={disabled} className={` btn mt-4 font-bold text-sm  py-1 text-white rounded ${disabled ? "bg-gray-400" : "bg-[#00D390]"}`}>
                            
                            {disabled?"Installed":  `Install Now (${size} MB) ` } 
                            
                            </button> 

                    </div>


                     






                </div>
                 
            </div>


            <div className=' space-y-5'>

                <div className=' bg-base-100 border-2 border-gray-400 rounded-xl md:p-3 h-96'>

<ResponsiveContainer width="100%" height="100%">
      <BarChart
         layout="vertical"
        width={500}
        height={300}
        data={[...(app?.ratings || [])].reverse()}
        margin={{
          top: 10,
          right: 30,
          left: 40,
          bottom: 10,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type='number' />
        <YAxis dataKey="name" type='category' width={70}  />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#FF8C00" barSize={20} radius={[5,5,5,5]} activeBar={<Rectangle fill="pink" stroke="blue" />} />
    
      </BarChart>
    </ResponsiveContainer>


                </div>
                
            </div>


            <div className='text-center  my-6'>

                <h1 className='  my-5 font-bold text-xl '> {title}  <span className='text-sm'>Description</span> </h1>


                <p className='text-gray-700 '>
                    {description}
                </p>
            </div>














           
           <ToastContainer />
           
        </div>
    );
};

export default Drescription;