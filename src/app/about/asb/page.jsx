import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
    <>
    <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
       
       <img src="/asb1.png" alt="asbimg" className='w-full h-full object-cover'/>

        </div>
        <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20'>
          <div className='hidden md:w-1/4 md:flex border-r p-5'>
            <Sidebar/>
          </div>
          <div className='w-full md:w-3/4 '>
            <h1 className='text-[56px] font-semibold text-[#282828]'>ASB Philosophy</h1>
            <p className='text-[14px] text-[#282828] mt-5'>The philosophy of the Asian School of Business (ASB) reflects its commitment to creating a robust educational environment that blends academic rigor with practical applications. ASB aims to prepare globally competitive business leaders, managers, and entrepreneurs by integrating traditional management principles with contemporary challenges in business. </p>
 <p className='text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-[#282828] mt-5'>The institution believes in fostering adaptability in its students, ensuring they are prepared for the dynamic and evolving global business environment. This is achieved through a curriculum that balances theoretical knowledge with hands-on learning experiences, such as internships, industry collaborations, and international exposure.</p>
 <p className='text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-[#282828] mt-5'> 

ASB also emphasizes interdisciplinary learning and holistic development. The institution encourages innovative thinking, ethical leadership, and research-driven decision-making, underpinned by partnerships with global organizations and academic institutions. The philosophy stresses the need for managerial decisions that combine systematic research with intuitive insights to address complex business problems effectively.</p>
 <p className='text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-[#282828] mt-5'> 

Furthermore, ASB promotes the development of socially responsible individuals who can contribute positively to society while excelling in their professional pursuits. By instilling values of innovation, adaptability, and ethical responsibility, ASB aims to equip its students to lead with impact in a globalized world. </p>
        
          </div>


        </div>
    </>
  )
}

export default page
