import React from "react";

function Projects(){
       return(
        <section id="projects" className="">
            <h2 className="text-3xl text-sky-400 font-bold text-center mb-6">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-6">
                <div  className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-sky-500 transition">
                    <h3 className="text-xl font-semibold text-white text-center">Mi Clone</h3>
                    <p className="text-gray-300 mt-2 text-center">Reacreated Mi clone using React , Node and MySQL</p>
                </div>
                <div  className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-sky-500 transition">
                    <h3 className="text-xl font-semibold text-white text-center">Mi Clone</h3>
                    <p className="text-gray-300 mt-2 text-center">Reacreated Mi clone using React , Node and MySQL</p>
                </div>
            </div>

        </section>
       );


}
export default Projects;