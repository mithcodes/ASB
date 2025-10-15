import React from 'react'

const page = () => {
  return (
    <>
    <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
      <img src="/council1.png" alt="asbimg" className='w-full h-full object-cover'/>
    </div>

      <div className="customContainer mx-auto mt-20">
  {/* Heading */}
  <h2 className="font-semibold text-gray-800 text-2xl sm:text-3xl md:text-4xl lg:text-[44px] text-center">
    Core Advisory <span className="text-[#0AAEAF]">Council</span>
  </h2>

  {/* Card Grid */}
  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    
    {/* Card 1 */}
    <div className="bg-white overflow-hidden text-center">
      <div className="w-full aspect-[4/3]">
        <img src="/council2.png" alt="Karl Bardosh" className="w-full h-full object-cover"/>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Prof. Karl Bardosh</h3>
        <p className="text-sm text-gray-600">NYU Tisch School of Arts</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="bg-white overflow-hidden text-center">
      <div className="w-full aspect-[4/3]">
        <img src="/councile3.png" alt="Anil Kapoor" className="w-full h-full object-cover"/>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Anil Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Actor</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="bg-white overflow-hidden text-center">
      <div className="w-full aspect-[4/3]">
        <img src="/council4.png" alt="Boney Kapoor" className="w-full h-full object-cover"/>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Boney Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Film Producer</p>
      </div>
    </div>

  </div>
</div>


    <div className="customContainer mx-auto mt-20">
  {/* Heading */}
  <h2 className="text-[34px] font-semibold text-black">
    Core Management
  </h2>

  {/* Card Container */}
  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    
    {/* Card 1 */}
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/council6.png" alt="Karl Bardosh" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Prof. Karl Bardosh</h3>
        <p className="text-sm text-gray-600">NYU Tisch School of Arts</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/council5.png" alt="Anil Kapoor" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Anil Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Actor</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className=" bg-white  overflow-hidden text-center">
      <img src="/council8.png" alt="Boney Kapoor" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Boney Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Film Producer</p>
      </div>
    </div>


     <div className=" bg-white  overflow-hidden text-center">
      <img src="/council9.png" alt="Boney Kapoor" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Boney Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Film Producer</p>
      </div>
    </div>

     <div className=" bg-white shadow-lg rounded-lg overflow-hidden text-center">
      <img src="/council10.png" alt="Boney Kapoor" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Boney Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Film Producer</p>
      </div>
    </div>

     <div className=" bg-white shadow-lg rounded-lg overflow-hidden text-center">
      <img src="/council4.png" alt="Boney Kapoor" className="w-full h-[250px] object-cover"/>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#0AAEAF]">Boney Kapoor</h3>
        <p className="text-sm text-gray-600">Renowned Film Producer</p>
      </div>
    </div>

  </div>
</div>


    </>
  )
}

export default page
