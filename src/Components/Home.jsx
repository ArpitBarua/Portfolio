import React from "react";
import banner from "../assets/b5.avif"
import dp from "../assets/dp.jpg"
function Home() {
    return (
        <>
        <section id="home" className="relative text-center py-24 animate-none-fade-in">
        <img src={banner} alt="Banner" className="absolute top-0 left-0 w-full h-100 object-cover opacity-20 z-0"/>
        <div className="relative z-10">
            <h1 className="text-5xl font-bold text-sky-400 drop-shadow-lg"> Arpit Barua</h1>
            <p className="mt-3 text-xl text-gray-200">Full Stack || MERN Stack Developer + PHP Stack</p>
            <img src={dp} alt="Profile" className=" w-40 h-40 rounded-full border-4 border-sky-400 mx-auto mt-6" />
        </div>

        </section> 
        </>
    );
}

export default Home;