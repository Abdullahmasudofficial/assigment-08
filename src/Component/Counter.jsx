import React from 'react';

const Counter = () => {
    return (
        <div className='flex flex-col justify-center items-center h-[400px] w-full bg-[#632EE3]'>
        <div className=' w-8/12 '>
          
          <h1 className='text-center text-white font-bold text-4xl'>Trusted by Millions, Built for You</h1>

        <div className=' my-5 space-x-5 flex justify-center items-center w-full bg-[#632EE3]'>
              <div className=' mt-5 w-full text-white flex justify-around items-center '>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
          </div>
        </div>




        </div>
        </div>
    );
};

export default Counter;