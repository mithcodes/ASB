import Sidebar from '@/component/Sidebar'
import React from 'react'

const page = () => {
  return (
   <>
   <div className='w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[600px] object-cover'>
          
          <img src="/af1.png" alt="asbimg" className='w-full h-full object-cover'/>
   
           </div>
           <div className='customContainer h-auto flex justify-center mx-auto mt-20 mb-20'>
             <div className=' hidden md:w-1/4 md:flex p-5'>
<Sidebar/>
             </div>
             <div className='w-full  md:w-3/4 p-5'>
               <h1 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-black">
    Alliance And <span className="text-[#0AAEAF]">Partnerships</span>
  </h1>
           

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1 ">
    {/* Logo 1 */}
  

   <div className="flex items-center justify-center  shadow-md  h-[100px]">
    <img src="/af2.png" alt="AAFT" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 2 */}
  <div className="flex items-center justify-center  border-blue-500 shadow-md  bg-white h-[100px]">
    <img src="/af3.png" alt="Career Launcher" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 3 */}
  <div className="flex items-center justify-center  border-blue-500  shadow-md  bg-white h-[100px]">
    <img src="/af4.png" alt="Country Politics" className="max-w-full max-h-full object-cover" />
  </div>


   <div className="flex items-center justify-center   shadow-md  bg-white h-[100px]">
    <img src="/af5.png" alt="AAFT" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 2 */}
  <div className="flex items-center justify-center  shadow-md  bg-white h-[100px]">
    <img src="/af6.png" alt="Career Launcher" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 3 */}
  <div className="flex items-center justify-center  shadow-md  bg-white h-[100px]">
    <img src="/af7.png" alt="Country Politics" className="max-w-full max-h-full object-cover" />
  </div>


   <div className="flex items-center justify-center   shadow-md  bg-white h-[100px]">
    <img src="/af8.png" alt="AAFT" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 2 */}
  <div className="flex items-center justify-center   shadow-md  bg-white h-[100px]">
    <img src="/af9.png" alt="Career Launcher" className="max-w-full max-h-full object-cover" />
  </div>

  {/* Logo 3 */}
  <div className="flex items-center justify-center     shadow-md  bg-white h-[100px]">
    <img src="/af10.png" alt="Country Politics" className="max-w-full max-h-full object-cover" />
  </div>


    </div>

             </div>
   
   
           </div>   
   
   </>
  )
}

export default page
