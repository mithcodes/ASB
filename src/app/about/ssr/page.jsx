"use client";


import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
   <>
       <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
          
          <img src="/ssr1.png" alt="asbimg" className='w-full h-full object-cover'/>
   
           </div>
           <div className='w-4/5 h-[500px] flex justify-center mx-auto mt-20 mb-20'>
             <div className='w-1/4  p-10'>
<Sidebar/>
             </div>
             <div className='w-3/4 p-10'>
               <h1 className='text-[46px] font-semibold text-[#0AAEAF]'>NAAC-ASB-SSR</h1>
               <div className="w-[39px] h-[32px]">
                <img   className="w-full h-full object-cover"  src="/pdf.svg" alt="line"/>
               </div>
             </div>
   
   
           </div>  
           </> 
  )
}

export default page
