import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
   <>
       <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
          
          <img src="/legacy1.jpg" alt="asbimg" className='w-full h-full object-cover'/>
   
           </div>
           <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20'>
             <div className=' hidden md:flex w-1/4  '>
<Sidebar/>
             </div>
             <div className='w-full md:w-3/4 p-2'>
               <h1 className=' font-semibold text-[#0AAEAF]'>Our Legacy</h1>
               <p className='text-[14px] text-[#282828] mt-5'>Under the aegis of Asian Education Group (AEG) with a legacy of over 33 years, Asian School of Business (ASB) stands as a testament to its unwavering focus on delivering an impactful and industry-relevant education. At ASB, our values are rooted in a relentless commitment to excellence in education, innovation, and holistic development. Since its inception, ASB has emerged as a distinguished institution in the Delhi-NCR region, cultivating future leaders equipped with the skills and knowledge to excel in a dynamic global landscape. 

  </p>
    <p className='text-[14px] text-[#282828] mt-5'>ASB stands out for its forward-thinking approach, blending traditional academic rigor with cutting-edge experiential learning. Our programs in business administration, computer applications, and commerce are designed not only to provide foundational knowledge but also to foster creativity, critical thinking, and practical application. Our partnerships with prestigious organizations, industry certifications, and international exposure opportunities are a testament to our focus on staying relevant in today’s ever-evolving world.</p>
    <p className='text-[14px] text-[#282828] mt-5'> 
   
   Community engagement and social responsibility are integral to our ethos. Through initiatives like the Community Service Club and collaborations with prominent organizations, we inspire students to make meaningful contributions to society. This dedication extends to fostering leadership, teamwork, and ethical business practices, creating well-rounded individuals prepared for both professional and personal success.</p>
    
           
             </div>
   
   
           </div>   



   <div className="relative w-full h-auto ">
  {/* Background Image */}
  <img 
    src="/legacy2.png" 
    alt="background" 
    className="w-full h-[180px] sm:h-[200px] md:h-[300px] lg:h-[400px] object-cover"
  />

  {/* Overlay Color */}
  <div className="absolute inset-0 bg-[#8FD0DF]"></div>

  {/* Content inside div */}
  <div className="customContainer flex items-center justify-center  h-auto mx-auto absolute inset-0">
    <p className=' text-white text-sm sm:text-base md:text-lg lg:text-xl'> 
   
   Community engagement and social responsibility are integral to our ethos. Through initiatives like the Community Service Club and collaborations with prominent organizations, we inspire students to make meaningful contributions to society. This dedication extends to fostering leadership, teamwork, and ethical business practices, creating well-rounded individuals prepared for both professional and personal success.</p>
    
  </div>
</div>



       </>
  )
}

export default page
