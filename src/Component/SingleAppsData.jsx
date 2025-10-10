import { ArrowDownToLine, FileDown, Star } from 'lucide-react';
import React from 'react';
import { NavLink } from 'react-router';


const SingleAppsData = ({app}) => {
    const {title,ratingAvg,downloads,id,image}=app
    return (

      <NavLink to={`/drescription/${id}`}>
        <div>
    <div>
    <div className=" card bg-base-100 hover:scale-105 transition ease-in-out  shadow-sm">
  <figure className='  p-3 '>
    <img className='rounded-2xl shadow'
      src={image}
      alt="Shoes" />
  </figure>
  <div className=" border-t-2 border-gray-300 card-body">
    <h2 className="card-title">{title}</h2>
    <div className="flex justify-between items-center   ">
      <div>
        <p className="flex items-center gap-1 text-[#00D390] "><ArrowDownToLine /> <span className='px-2 font-bold rounded bg-[#F1F5E8]'>  {downloads}</span> </p>
      </div>
     <div className=''>
       <p className="text-[#FF8811]  gap-1 flex items-end  text-end "> <Star /> <span className='px-2 font-bold rounded bg-[#FFF0E1]'> {ratingAvg}</span> </p>
     </div>
     
    </div>
  </div>
</div>
        </div>
        </div>
      </NavLink>
      
    );
};

export default SingleAppsData;