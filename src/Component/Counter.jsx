import React from 'react';

const Counter = () => {
    return (
        <div className='pt-4 flex flex-col  justify-center items-center h-[400px] w-full bg-[linear-gradient(90deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)]'>
        <div className=' w-8/12 '>
          
          <h1 className='text-3xl text-center text-white font-bold md:text-6xl'>Trusted by Millions, <br /> Built for You</h1>

        <div className='flex my-5 space-x-5 flex-col md:flex-row  justify-center items-center w-full '>
              <div className=' gap-y-2 mt-5 w-full flex-col md:flex-row text-white flex justify-around items-center '>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-2xl md:text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-2xl md:text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
             <div className='flex justify-center items-center flex-col'>
            <p className=' text-sm text-white '>Total Downloads</p>
            <h2 className='text-2xl md:text-6xl font-bold '>29.6M</h2>
            <p className='text-white text-sm'>21% more than last month</p>
           
             </div>
          </div>
        </div>




        </div>
        </div>
    );
};

export default Counter;