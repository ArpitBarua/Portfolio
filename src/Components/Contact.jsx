import React, { useState } from "react";

function  Contact(){
    const [formData, setFormData] = useState({name:'', email:'', message:''});

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    }

    const handleSubmit = async e => {
        e.preventDefault();
            try{
                const res = await fetch('https://localhost:5000/contact',{
                    method:'POST',
                    headers:{'Content-Type':'application/json'},
                    body:JSON.stringify(formData),
                });

                if(res.ok){
                    alert("Message Sent Successfully");
                    setFormData({name:'', email:'', message:''});
                }
                else {
                    alert("Faild to Send the Message");
                }

             } catch (err){
                console.error(err);
                alert('Error Submitting the form');
             }
    };
    
    

    return(
       <section id="contact" className="bg-gray-900 p-8 animate-fade-in text-center">
        <h2 className="text-3xl text-sky-400 font-bold mb-6">Contact Form</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
             <input name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 bg-black text-white border border-sky-400 rounded" placeholder="Name" />
             <input name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 bg-black text-white border border-sky-400 rounded" placeholder="Email" />
             <textarea name="message" value={formData.message} onChange={handleChange} required className="w-full p-2 bg-black text-white border border-sky-400 rounded" placeholder="Message" rows="4" />
             <button type="submit" className=" w-full bg-sky-400 hover:bg-sky-400 text-white p-2 rounded shadow">Send</button>
        </form>

       </section>



    );


}

export default Contact;