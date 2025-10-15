"use client";
import Sidebar from '@/component/Sidebar'

import { Plus, Minus } from "lucide-react";
import { useState } from 'react';

const page = () => {
const [openIndex, setOpenIndex] = useState(null);

const toggleAccordion = (index) => { 
    if (openIndex === index) { 
        setOpenIndex(null); 
     } else
         { setOpenIndex(index); 

          } 
        };

        const data = [
     { question: "Website", answer: "This section explains how air quality and biodiversity were analyzed in detail." },
     { question: "Student addmission", answer: "This section covers methods of water testing and usage analysis." }, 
     { question: "Accounts", answer: "This section provides insights into energy consumption and cost evaluation." } 
     ,
     { question: "Accounts", answer: "This section covers methods of water testing and usage analysis." }, 
     { question: "Library", answer: "This section provides insights into energy consumption and cost evaluation." }, 

{ question: "Website", answer: "This section explains how air quality and biodiversity were analyzed in detail." },
     { question: "Student addmission", answer: "This section covers methods of water testing and usage analysis." }, 
     { question: "Accounts", answer: "This section provides insights into energy consumption and cost evaluation." } 
     ,
     { question: "Student addmission", answer: "This section covers methods of water testing and usage analysis." }, 
     { question: "Library", answer: "This section provides insights into energy consumption and cost evaluation." }, 

    ];




  return (
    <>
      <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
       
       <img src="/governance.png" alt="asbimg" className='w-full h-full object-cover'/>

        </div>
        <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20 md:gap-5
        '>
          <div className='hidden md:w-1/4 md:flex p-10'>
            <Sidebar/>
          </div>
          <div className='w-full md:w-3/4 flex flex-col '>
          <div className='w-full h-auto p-10'>
            <h1 className='text-[40px] font-semibold text-[#282828] mb-5'>E-Governance Policy</h1>
            <h4 className='text-[30px] font-semibold text-[#0AAEAF]'>Objective</h4>
           
  <ul className='list-decimal list-disc text-[14px] md:text-[16px] text-[#282828] mt-4 space-y-2'>
    <li>Implementation of E-governance in better functioning of the institution</li>
    <li>Achieving efficiency in our functioning</li>
    <li>Promoting transparency and accountability</li>
    <li>Achieving paperless administration of the institution</li>
    <li>Facilitating online internal and external communication between stakeholders of the institution</li>
    <li>Providing easy access to information</li>
<li>Making the institution visible globally</li>
  </ul>
 </div>
          


<div className='w-full h-auto md:p-10'>
            
            <h4 className='text-[30px] font-semibold text-[#0AAEAF]'>Policy</h4>
           
     <p className=''>In order to provide simpler and efficient system of governance within the institution, it is decided to adopt and implement e-governance in maximum activities of our functioning. The institution has already started with e-governance in some aspects of functioning like admission process, library, student management. Now we have resolved to implement e-governance in few more areas and with this aim in view we have drafted this policy framework.</p>


     <p className='text-[14px] text-[#282828] mt-5'>For purpose of convenience, the policy is divided into various areas of operation. These areas of operation are illustrative and the institute reserves the right to implement e-governance as well even in the areas not enlisted herewith.</p>
 
          </div>

          <div className="w-full mx-auto mt-10"> <h2 className="text-lg font-semibold mb-4">Report</h2> <div className="bg-[#0AAEAF] text-white rounded-md">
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

          </div>


    </>
  )
}

export default page

