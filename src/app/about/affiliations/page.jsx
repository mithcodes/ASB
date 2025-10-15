import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
    <>
    <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover '>
       
       <img src="/banner1.jpg" alt="asbimg" className='w-full h-full object-cover'/>

        </div>
        <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20'>
          <div className='hidden md:w-1/4 md:flex p-5'>
        <Sidebar/>
          </div>
          <div className=' w-full md:w-3/4 '>
            <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#282828]'>Affliations and Approvals</h1>
            <p className='text-[14px] text-[#282828] mt-5'>The Asian School of Business (ASB) operates with strong affiliations and approvals that reflect its commitment to academic excellence and credibility. ASB is affiliated with Chaudhary Charan Singh University (CCSU), Meerut, one of India’s leading universities with A grade NAAC accreditation, thus enabling ASB to offer UGC-recognized full-time undergraduate degree programs such as BBA, BCA, and B.Com.  Additionally, our BBA and BCA programs are also AICTE approved and fulfil all standards of professional technical programs.  


    </p>
 
 <p className='text-[14px] md:text-[16px] leading-relaxed text-[#282828] mt-5'> 

ASB's distinction lies in its NAAC Accreditation, a mark of its adherence to the highest standards of quality in education, infrastructure, and teaching methodologies. The accreditation highlights ASB's focus on fostering academic rigor and holistic student development. NAAC accreditation also underscores the institution's dedication to promoting research, innovation, and community engagement.   
</p>
 <p className='text-[14px] md:text-[16px] text-[#282828] mt-5'> 

Additionally, ASB maintains an active industry interface and offers various certification programs in collaboration with globally renowned organizations, ensuring that its students gain practical knowledge and skills aligned with modern industry demands. </p>
        
          </div>


        </div>
    </>
  )
}

export default page
