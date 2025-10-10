import React from 'react';
import PlaystoreImg from "../assets/play.png"
import AppstoreImg from "../assets/app-store.png"
import HeroImg from "../assets/hero.png"
import Counter from './Counter';


const HeroArea = () => {
    return (
        <div className='my-16 '>
         <div className=' w-10/12 mx-auto text-center flex flex-col justify-center items-center space-y-5'>
            <h1 className=' font-bold text-4xl md:text-6xl'>We Build <br /> <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]     ' >Productive</span> Apps</h1>
            <p className=' text-[#627382]'> we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact</p>
            <div >
                <button className=' mx-2 btn'> <img className='w-4' src={PlaystoreImg} alt="" /> <a href="https://play.google.com/">Google Play</a></button>
                <button className='btn' > <img className='w-4' src={AppstoreImg} alt="" /> <a href="https://www.apple.com/app-store/">App Store</a></button>
            </div>
            <div>
                <img src={HeroImg} alt="" />
            </div>

         </div>
         <Counter></Counter>
        </div>
    );
};

export default HeroArea;