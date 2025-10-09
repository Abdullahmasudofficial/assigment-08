import React from 'react';
import { NavLink, useParams } from 'react-router';
import useApps from '../Hooks/useCustomHook';
import downloadImg from '../assets/icon-downloads.png'
import strImg from '../assets/icon-ratings.png'
import likedImg from '../assets/icon-review.png'
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';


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





    const {title,companyName,reviews,ratingAvg,downloads,size,description}=app || {}

    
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


                         <button onClick={handleLocalStorage} className={`btn mt-4 font-bold text-sm  py-1 text-white rounded  bg-[#00D390]`}>Install Now (<span>{size}</span> MB)</button> 

                    </div>
                </div>
                 
            </div>


            <div className=' space-y-5'>

                <div className=' bg-base-100 border-2 border-gray-400 rounded-xl p-3 h-96'>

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














           
        </div>
    );
};

export default Drescription;