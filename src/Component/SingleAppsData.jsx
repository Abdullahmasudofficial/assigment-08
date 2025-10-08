import React from 'react';
import { NavLink } from 'react-router';


const SingleAppsData = ({app}) => {
    const {title,ratingAvg,downloads,id}=app
    return (

      <NavLink to={`/drescription/${id}`}>
        <div>
    <div>
    <div className=" card bg-base-100 hover:scale-105 transition ease-in-out  shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="flex justify-center  ">
      <p className="text-[#00D390] "> <span className=' rounded bg-[#F1F5E8]'>{downloads}</span> </p>
      <p className="text-[#00D390] text-end "> <span className=' rounded bg-[#FFF0E1]'>{ratingAvg}</span> </p>
     
    </div>
  </div>
</div>
        </div>
        </div>
      </NavLink>
      
    );
};

export default SingleAppsData;