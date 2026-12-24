import React from "react";

function Header(){
    return(
        <nav calssName="stickly top-0 bg-black p-4 shadow-md z-50 backdrop-blur bg-opacity-70">
            <div className="flex justify-between max-w-6xl mx-auto items-center">
                <h1 className="text-sky-400 font-extrabold text-2xl">Arpit</h1>
                <div className="space-x-4 text-5m md:text-base">
                    {['Home', 'About', 'Skills', 'Education', 'Projects', 'Experience'].map(section =>(
                        <a key={section} href={"#%{section}"} className="hover:text-sky-300 transition-capitalize">{section}</a>
                    ))}
                </div>
            </div>

        </nav>
    );
}

export default Header;