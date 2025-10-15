 import React from 'react'
 
 const page = () => {
   return (
     <>
     <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
       <img src="/management.png" alt="asbimg" className='w-full h-full object-cover'/>
     </div>
        <div className='max-w-full flex flex-col  h-auto gap-5'>
  {/* Heading */}
  <h1 className='text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0AAEAF] m-2  p-2 '>Management</h1>


  <div className='customContainer flex flex-col-reverse md:flex-row h-auto gap-5'>
    {/* Text Section */}
    <div className='w-full md:w-1/2 p-2'>
    <h2 className='text-xl sm:text-2xl md:text-[30px] font-semibold text-[#0AAEAF] mb-1'>Chairman’s Message</h2>
      <p className='text-sm sm:text-base md:text-[14px]  text-[#282828] mt-6'>
        We at Asian School of Business (ASB) believe that education in business management is not just about management but it is also about how management can improve various other disciplines and functions of which business is comprised of. We also believe in adapting the western education model to suit the socio-economic conditions prevailing in this part of the world. 

 
      </p>
      <p className='text-sm sm:text-base md:text-[14px]  text-[#282828] mt-'>
        We are aware that with globalization coupled with dismantling of rigid regulatory frameworks across the world, business environment has become very dynamic and the modern day manager must be capable of adapting to the fast changing business environment. We are conscious of the fact that to be at the cutting edge of the business education and training, the B-Schools have to work in partnership not only with the business-houses but also with similar institutions across the world.      </p>
    </div>

    {/* Image Section */}
    <div className='w-full md:w-1/2 md:p-2'>
      <img src="/d1.png" alt="asbimg" className='w-full h-full object-cover'/>
    </div>

</div>







   <div className='customContainer h-auto '>

<div className='w-full md:w-1/2 md:p-2'>
      <img src="/d2.png" alt="asbimg" className='w-full h-full object-cover'/>
    </div>

    {/* Text Section */}
    <div className='w-full md:w-1/2 p-2'>
    <h2 className='text-xl sm:text-2xl md:text-[30px] font-semibold text-[#0AAEAF] mb-1'>Chairman’s Message</h2>
      <p className='text-[14px] text-[#282828] mt-2'>
        Asian School of Business is dedicated to its responsibility of creating a global knowledge disseminating hub that transcends national and international borders, thereby transforming every student into an excellent future manager and leader. 



 
      </p>
      <p className='text-sm sm:text-base md:text-[14px] text-[#282828] mt-2'>
        The institute’s core values are derived from its engagement in high-quality research and excellent innovative teaching methods, combined with experiential learning in the form of internships for students with top management firms and companies, workshops by distinguished industry experts, and student exchange programs that expose them to the international business environment.
 </p>

 <p className='text-sm sm:text-base md:text-[14px] text-[#282828] mt-2'>
        Asian School of Business fosters and nurtures leaders capable of making a difference in the management of corporate and other sectors.
 </p>


    </div>

    {/* Image Section */}
    
  </div>


<div className='customContainer flex flex-col-reverse md:flex-row h-auto gap-5 h '>



    {/* Text Section */}
    <div className='w-full md:w-1/2 md:p-2 '>
    <h2 className='text-xl sm:text-2xl md:text-[30px] font-semibold text-[#0AAEAF] mb-1'>Chairman’s Message</h2>
      <p className='text-sm sm:text-base md:text-[14px] text-[#282828] mt-2'>
        I am thrilled to welcome you to the Asian Business School. As part of the founding team, I am committed to nurturing not only academically proficient individuals but also those who are well-rounded and prepared for the challenges and opportunities of the global business landscape. At ABS, we prioritize personal growth, creativity, and collaboration, offering a plethora of extracurricular activities, clubs, and events that foster leadership and innovation. 



 
      </p>
      <p className='text-[14px] text-[#282828] mt-2'>
       Our curriculum is designed to bridge the gap between industry and academia, ensuring our students gain real-world insights and experiences through industry projects, internships, and guest lectures. 
   </p>

 <p className='text-sm sm:text-base md:text-[14px] text-[#282828] mt-2'>
      We are dedicated to instilling in our students a sense of social responsibility, ethical awareness, and a commitment to sustainability and community engagement.

   </p>

    </div>

<div className='w-full md:w-1/2 md:p-2'>
      <img src="/d3.png" alt="asbimg" className='w-full h-full object-cover'/>
    </div>

    {/* Image Section */}
    
  </div>

</div>


     </>
   )
 } 
 
 export default page
 