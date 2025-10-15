import React from 'react'

const page = () => {
  return (
    <>
  <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
      <img src="/director.png" alt="asbimg" className='w-full h-full object-cover'/>
    </div>

      <div className="customContainer mx-auto mt-20">
  
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800">
    Core Advisory <span className="text-[#0AAEAF]">Council</span>
  </h2>

  
  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    
  
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/direct1.png" alt="Karl Bardosh" className="w-full aspect-[4/3] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Dr. Lalitya Vir Srivastava</h3>
        <p className=" text-gray-600">Director, Asian Education Group</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/direct2.png" alt="Anil Kapoor" className="w-full aspect-[4/3] object-cover"/>
      <div className="p-4">
        <h3 className=" text-[#0AAEAF]">Dr. Saurabh Sharma</h3>
        <p className=" text-gray-600">Director, Asian Education Group</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/direct3.png" alt="Boney Kapoor" className="w-full aspect-[4/3] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Dr. Gurdeep Singh Raina</h3>
        <p className="text-sm text-gray-600">Director, Asian Education Group</p>
      </div>
    </div>

  </div>
</div>
    </>
  )
}

export default page
