"use client";


import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
   <>
       <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
          
          <img src="/ssr1.png" alt="asbimg" className='w-full h-full object-cover'/>
   
           </div>
           <div className='w-4/5 h-[500px] flex justify-center mx-auto mt-20 mb-20'>
             <div className='hidden md:w-1/4 md:flex p-5'>
<Sidebar/>
             </div>
             <div className='w-3/4 grid grid-cols-3
              '>
                 <h1 className='col-span-3 text-[46px] font-semibold text-[#0AAEAF]'>
    Mandatory Disclosure
  </h1>
                
               {/* <h1 className='text-[46px] font-semibold text-[#0AAEAF]'>Mandatory Disclosure</h1> */}
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>

             </div>
   
   
           </div>  
           </> 
  )
}

export default page
