"use client";

import React from 'react'
import { Plus, Minus } from "lucide-react";
import { useState } from 'react';




const page = () => {

 const [openIndex, setOpenIndex] = useState(null);
const [openIndex1, setOpenIndex1] = useState(null);



 const toggleAccordion = (index) => { 
    if (openIndex === index) { 
        setOpenIndex(null); 
     } else
         { setOpenIndex(index); 

          } 
        };


        const toggleAccordion1 = (index) => { 
    if (openIndex1 === index) { 
        setOpenIndex1(null); 
     } else
         { setOpenIndex1(index); 

          } 
        };


        const data = [
     { question: "Prof. Karl Bardosh", answer: "Master Prof., New York University" },
    { question: "Dr. Amitanshu Das", answer: "Master Prof., New York University" },

{ question: "Dr. Dorothy", answer: "Master Prof., New York University" },

{ question: "Dr. javaid laghari", answer: "Master Prof., New York University" },
{ question: "Prof. Katherine Blaskhi", answer: "Master Prof., New York University" },
{ question: "Dr padmesh gupta ", answer: "Master Prof., New York University" },
        ]


   const data1 = [
     { question: "Prof. sudhir K. Jain", answer: "Master Prof., New York University" },
    { question: "Dr. Naushadul Haque Mullick", answer: "Master Prof., New York University" },

{ question: "Prof Kartik Dave", answer: "Master Prof., New York University" },

{ question: "Mr Sudhir Mehani", answer: "Master Prof., New York University" },

{ question: "Mr Saurabh Sharma ", answer: "Master Prof., New York University" },




    ];

  return (
    <>
    <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
        <img src="/gov1.jpg" alt="asbimg" className='w-full h-full object-cover'/>
    </div>
    
    <div className='w-full h-auto my-20'>
     <div className='customContainer mx-auto'> 
         <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800'>Board of   <span className='text-[#0AAEAF]'>Governors and Advisors</span></h1>
         <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#0AAEAF]     mt-2'>Board of Advisors</h2>
         </div>

         <div className='customContainer mx-auto mt-10'>
         <div className="w-full mx-auto mt-10"> 
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold font-semibold mb-4">International Members</h2>
         
          <div className="bg-[#0AAEAF] text-white rounded-md">
               {data.map((item, index) => ( 
                  <div key={index} className="border-b border-white/40"> 
                  <div className="flex justify-between items-center p-4 cursor-pointer" onClick={() => toggleAccordion(index)} > 
                  <span className="font-medium">{index + 1}. {item.question}</span>
                   {openIndex === index ? ( <Minus className="w-5 h-5" /> ) : ( <Plus className="w-5 h-5" /> )} 
                   </div> 
                   {openIndex === index && ( <div className="p-4 bg-[#0AAEAF] text-white text-sm"> {item.answer} </div> )} 
                   </div> ))} 
                   </div> 
                   </div>


         </div>

<div className='customContainer mx-auto mt-10'>
         <div className="w-full mx-auto mt-10"> 
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold font-semibold mb-4">National Members</h2>
         
          <div className="bg-[#0AAEAF] text-white rounded-md">
               {data1.map((item, index) => ( 
                  <div key={index} className="border-b border-white/40"> 
                  <div className="flex justify-between items-center p-4 cursor-pointer" onClick={() => toggleAccordion1(index)} > 
                  <span className="font-medium">{index + 1}. {item.question}</span>
                   {openIndex1 === index ? ( <Minus className="w-5 h-5" /> ) : ( <Plus className="w-5 h-5" /> )} 
                   </div> 
                   {openIndex1 === index && ( <div className="p-4 bg-[#0AAEAF] text-white text-sm"> {item.answer} </div> )} 
                   </div> ))} 
                   </div> 
                   </div>


         </div>




    </div>
    

    </>
  )
}

export default page
