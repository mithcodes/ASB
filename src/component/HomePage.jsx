
"use client";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";



const HomePage = () => {

  const swiperRef = useRef(null);

   
  
   const images = [
    { src: "/c1.png", title: "Sports To Sports & Recreation Facility" },
    { src: "/c2.png", title: "Computer Lab To Computer Lab/ IT Resource Center" },
    { src: "/c3.png", title: "Classrooms To Tech-Enabled Classrooms" },
    { src: "/c4.png", title: "Library To Library & Resource Center" },
    { src: "/c5.png", title: "Auditorium" },
  ];
   

const images2 = [
    {
      src: "/st1.png",
      title: "BBA (General/International)",
      desc: "3 Year BBA Degree Program with Additional Diplomas and Certifications in:"
    },
    {
      src: "/st2.png",
      title: "BCA (General/International)",
      desc: "3 Year BCA Degree Program with Additional Diplomas and Certifications in"
    },
    {
      src: "/st1.png",
      title: "BBA (Honours)",
      desc: "With specialization and industry exposure"
    },
    {
      src: "/st1.png",
      title: "BBA (General/International)",
      desc: "3 Year BBA Degree Program with Additional Diplomas and Certifications in:"
    },
    {
      src: "/st2.png",
      title: "BCA (General/International)",
      desc: "3 Year BCA Degree Program with Additional Diplomas and Certifications in"
    },
    {
      src: "/st1.png",
      title: "BBA (Honours)",
      desc: "With specialization and industry exposure"
    }
  ];


   

  

  


  return (
    <>
    <div className=" relative w-full h-[300px] md:h-[630px] ">
      <img 
        src="/banner.jpg" 
        alt="Hero background" 
        className="w-full h-full  object-cover"
      />
       
      </div> 
      
<div className="relative w-full min-h-[400px] md:h-[565px]  bg-cover bg-center bg-[url('/bg-home.png')]"> 
 {/* <div className='flex flex-col w-full sm:w-[400px] md:w-[640px] h-auto md:ml-[159px] mx-auto'> */} 

  <div className="absolute inset-0 flex flex-col md:flex-row px-4 md:px-10">
    {/* Left Text */}
    <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
    <div className='flex flex-col sm:w-[400px] md:w-[640px] h-auto ml-[159px] '>
      
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
        Welcome to
      </h1>
      <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-[#0AAEAF] mt-2">
        Asian School of Business
      </h2>
    </div>
    </div>

    
  <div className=" w-full md:w-1/2 flex items-center justify-center max-w-xl text-sm md:text-base lg:text-lg px-4 md:px-0">
  <div className="flex flex-col sm:w-[90%] md:w-[700px] h-auto">
    <p className="text-sm mt-4
     md:text-[18px] lg:text-[20px] font-normal leading-relaxed tracking-normal capitalize font-[Akwe_Pro]">
      Asian School of Business was set up with a vision to promote excellence in education and to meet the amplifying demand for qualified professionals in the field of business management and computer applications.
    </p>

    <p className="text-[#282828] mt-4 text-sm md:text-[18px] lg:text-[20px] font-normal leading-relaxed tracking-normal capitalize font-[Akwe_Pro]">
      At present,<b> ASB not only offers BBA (General) & BBA (International),</b> but also offers degree programs including <b>BCA (General), BCA (International),</b> B.Com and <b>BSc.(CS)</b> in affiliation with the CCS University. ASB facilitates tailored courses to provide students with an industry-relevant degree.
    </p>
    <div className="mt-6">
          <img src="/homeread.png" alt="Read More" 
          className="w-[120px] md:w-[200px] h-auto"
          />
        </div>
  </div>
  
</div>


</div>
</div>

<div className="relative w-full min-h-[600px] bg-cover bg-center bg-[url('/mask.png')] flex items-center justify-center ">
 
      {/* Overlay (dark shade for readability) */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row  px-10 md:px-20 py-10 text-white">
        
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col  gap-20  items-centerjustify-center">
        <div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold gap-30 text-[#F4F4F4]">
            Why Choose 
          </h2>
          <span className="text-[#8FD0DF] text-xl md:text-3xl lg:text-4xl">Asian School Of Business</span>
          <p className="mb-6 text-sm md:text-base lg:text-lg mt-4 text-[#F4F4F4]">
            Is One Of The Best Colleges For BBA/BCA/B.Com/BSc(CS) In Delhi-NCR?
          </p>
          </div>
          <div>
          <h3 className="text-lg md:text-2xl lg:text-3xl font-semibold mb-4">
    10-Day Fully Paid Residential Learning Workshop To Los Angeles, USA
  </h3>
  <button>
    <img className="w-[150px] md:w-[200px] h-auto" src="/learnmore.png" alt="Apply Now" />
  </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 md:mt-0 ">
          <div className='w-full sm:w-[120px] h-[120px] flex flex-col items-start justify-start gap-4  max-w-sm'>
            <img  className="w-10 h-10 md:w-12 md:h-12" src="/document.png" alt="Document" />
            <p className="font-semibold text-sm sm:text-base md:text-lg">NAAC Accredited, full-time UGC approved degree programs.</p>
          </div>
          <div className='w-[300px] h-[120px] flex flex-col items-start justify-start gap-[20px]'>
            <img  className="w-[50px] h-[50px]" src="/graduationcap.png" alt="Student" />
            <p className="ont-semibold text-sm sm:text-base md:text-lg">Part of Asian Education Group (AEG)</p>
          </div>
          <div className='w-[300px] h-[120px] flex flex-col items-start justify-start gap-[20px]'>
            <img  className="w-[50px] h-[50px]" src="/hand.png" alt="Hand" />
            <p className="ont-semibold text-sm sm:text-base md:text-lg">An International Association with USC-School of Cinematic Arts, Los Angeles, USA</p>
          </div>
          <div className='w-[300px] h-[120px] flex flex-col items-start justify-start gap-[20px]'>
            <img  className="w-[50px] h-[50px]" src="/person.png" alt="Medal" />
            <p className="ont-semibold text-sm sm:text-base md:text-lg">40+ highly qualified faculty with benchmark teaching methodologies</p>
          </div>
          <div className='w-[300px] h-[120px] flex flex-col items-start justify-start gap-[20px]'>
            <img  className="w-[50px] h-[50px]" src="/cup.png" alt="Trophy" />
            <p className="ont-semibold text-sm sm:text-base md:text-lg">Awarded as ‘Top Institute of India 2018’ by Competition Success Review</p>
          </div>
          <div className='w-[300px] h-[120px] flex flex-col items-start justify-start gap-[20px]'>
            <img  className="w-[50px] h-[50px]" src="/badge.png" alt="Excellence" />
            <p className="font-semibold text-sm sm:text-base md:text-lg">33 years of Excellence in Education</p>
          </div>
        </div>

      </div>
    </div>
      

<div className="w-full mb-6">
      {/* Header */}
      <div className="flex justify-between items-center m-4">
        <h1 className="font-extrabold text-2xl md:text-4xl text-[#0AAEAF]">
          Programs
        </h1>
        <div className="flex gap-3">
          <button
             onClick={() => swiperRef.current?.slidePrev()}
            className="bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
          >
            <ChevronLeft size={28} />
          </button>
          <button
           onClick={() => swiperRef.current?.slideNext()}
            className="bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="overflow-hidden w-full relative">
        {/* <div className="flex transition-transform duration-500" 
             style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {images2.map((item, index) => (
            <div key={index} className="flex-shrink-0 w-full sm:w-1/3 p-2">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-[350px] md:h-[455px] object-cover rounded-xl"
              />
              <h6 className="text-white text-lg md:text-2xl mt-2 font-semibold text-center">
                {item.title}
              </h6>
            </div>
          ))}
        </div> */}
 <Swiper
    modules={[Navigation]}
    navigation
    spaceBetween={10}
    loop={true} // ✅ Loop enable
    onSwiper={(swiper) => (swiperRef.current = swiper)}
    breakpoints={{
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    }}
    autoplay={{
          delay: 3000, // 3 seconds
          disableOnInteraction: false, // user interaction ke baad bhi autoplay continue ho
        }}
  >
    {images2.map((item, index) => (
      <SwiperSlide key={index} className="p-2">
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-[350px] md:h-[455px] object-cover rounded-xl"
        />
        <h6 className="text-white text-lg md:text-2xl mt-2 font-semibold text-center">
          {item.title}
        </h6>
      </SwiperSlide>
    ))}
  </Swiper>


      </div>
    </div>


<div className=" relative bg-white w-full flex items-center justify-center mb-5">
  {/* Inner Card */}
  <div className="bg-[#0AAEAF] w-11/12 md:w-4/5 flex flex-col md:flex-row gap-6 p-6 ">
    
    {/* Left Part (Image + Name) */}
    <div className="w-full md:w-2/5 flex flex-col items-center">
      <img src="/home1.png" alt="img3" className="w-full max-w-sm h-auto object-cover rounded-lg" />

        <h6 className="text-center mt-2 text-white font-semibold left-2 text-lg md:text-xl  ">Dr. Sandeep Marwah</h6>
      
      
    </div>

    {/* Right Part (Text) */}
    <div className="w-full md:w-3/5 text-white flex flex-col justify-center">
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Founder's Vision</h1>
      <p className="text-sm md:text-base lg:text-lg leading-relaxed">
        We at Asian School of Business (ASB) believe that education in business
        management is not just about management but it is also about how
        management can improve various other disciplines and functions of which
        business is comprised of. We also believe in adapting the western
        education model to suit the socio-economic conditions prevailing in this
        part of the world.
        <br /><br />
        We are aware that with globalization coupled with dismantling of rigid
        regulatory frameworks across the world, business environment has become
        very dynamic and the modern day manager must be capable of adapting to
        the fast changing business environment.
      </p>
    </div>
  </div>
</div>

  <div className="w-full relative">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={10}
        slidesPerView={1}
        loop={true}
        onSwiper={(swiper) => (swiperRef.current = swiper)} // ✅ ref save
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img.src} alt={img.title} className="w-full h-[600px] object-cover" />
            <div className="absolute top-5 left-5 text-white">
              <h3 className="text-xl font-bold">{img.title}</h3>
            </div>
            <div className="flex mt-2  justify-center  gap-2 absolute bottom-2 left-1/2 -translate-x-1/2">
        {images.map((img, index) => (
          <img
            key={index}
            src={img.src}
            alt={img.title}
            className="w-32 h-20 object-cover cursor-pointer border"
            onClick={() => swiperRef.current?.slideTo(index)} // ✅ correct way
          />
        ))}
      </div>
            
         
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnails */}
      {/* <div className="flex mt-2 justify-center gap-2">
        {images.map((img, index) => (
          <img
            key={index}
            src={img.src}
            alt={img.title}
            className="w-20 h-12 object-cover cursor-pointer border"
            onClick={() => swiperRef.current?.slideTo(index)} // ✅ correct way
          />
        ))}
      </div> */}
    </div>
 
  {/* <div className="customContainer h-auto flex  flex-col justify-center items-center ">
    <div className="flex  items-start m-4">
 
  <h1 className='   leading-[80px] font-extrabold text-4xl text-[#0AAEAF]'>Student Testimonial</h1>
  </div>

  <div className="flex w-full h-auto gap-4 items-center">
    <img src="/test1.png" className="w-1/3 h-full object-cover" />
    <img src="/test2.png" className="w-1/3 h-full object-cover" />
    <img src="/test1.png" className="w-1/3 h-full object-cover" />
  </div>
</div> */}

<div className="flex flex-col sm:flex-row w-full h-auto gap-4 items-center overflow-hidden">
  <img src="/test1.png" className="w-full sm:w-1/3 h-full object-cover rounded" />
  <img src="/test2.png" className="w-full sm:w-1/3 h-full object-cover rounded" />
  <img src="/test1.png" className="w-full sm:w-1/3 h-full object-cover rounded" />
</div>




<div className="w-full bg-white flex flex-col items-center justify-center gap-y-8 py-10">
  <div className="flex flex-col-reverse md:flex-row w-11/12 md:w-4/5 h-auto md:h-[300px] gap-4"> 
  <div className="w-full md:w-1/2 h-auto flex flex-col justify-center bg-white p-4 md:p-6 rounded-lg">
  <h1 className="text-2xl md:text-4xl text-[#0AAEAF] font-bold mb-2">Student of the month</h1>
  <span  className="text-sm md:text-base lg:text-lg leading-relaxed">Congratulations Mosammat Bushera (BCA Batch 2021) 
for being the Student of the Month - April'24</span>
<img src="/learnmore.png" alt="Student of the month" className="w-[231px] h-[60px] object-fit mt-4" />
  </div>
  <div className="w-full md:w-1/2 h-auto md:h-full">
  <img src="/cong1.png" alt="Student of the month" className="w-full h-full object-cover" />
  </div>
  
  </div>


   <div className="flex flex-col md:flex-row w-11/12 md:w-4/5 mx-auto h-auto md:h-[300px] gap-4">
    <div className="w-full md:w-1/2 h-auto md:h-full">
  <img src="/cong2.png" alt="Student of the month" className="w-full h-full object-cover" />
  </div>
<div className=" w-full md:w-1/2 h-full justify-center items-start bg-white flex flex-col mx-1">
  <h1 className="text-2xl md:text-4xl text-[#0AAEAF] font-bold mb-2">Student of the month</h1>
  <span className="text-sm md:text-base lg:text-lg leading-relaxed">Congratulations Mosammat Bushera (BCA Batch 2021) 
for being the Student of the Month - April'24</span>
<img src="/learnmore.png" alt="Student of the month" className="w-[231px] h-[60px] object-fit mt-4" />
  </div>
 
  
  </div>
   
  
  
  </div>

   <div className="customContainer h-auto flex  flex-col justify-center items-center ">
    <div className="flex  items-start m-4 w-4/5">

  <h1 className='text-2xl md:text-4xl text-[#0AAEAF]'>What’s New</h1>
  </div>

  <div className=" flex w-4/5 h-auto gap-4 items-center">
    <img src="/new1.png" className="w-1/3 h-full object-cover" />
    <img src="/new2.png" className="w-1/3 h-full object-cover" />
    <img src="/new1.png" className="w-1/3 h-full object-cover" />
  </div>
</div>


</>
        
  )
} 

export default HomePage;