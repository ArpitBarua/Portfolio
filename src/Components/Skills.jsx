import React from "react";
function Skills() {
    const skills=['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Tailwind CSS', 'MYSQL', 'Git', 'GitHub'];
    return(
        <section id="skills" className="bg-gray-900 p-8 animate-fade-in">
         <h2 className="text-3xl text-sky-400 font-bold text-center mb-6">Skills</h2>
         <div className="flex flex-wrap justify-center gap-4n text-white text-5m">
            {
            skills.map(skill => (
                <span key={skill} className="bg-gradient-to-r from-sky-500 tosky-600 px-4 py-2 rounded-full shadow">{skill}</span>
            ))
            }
         </div>

        </section>
    );
}

export default Skills;