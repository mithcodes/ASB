// import Link from 'next/link';
// import React from 'react';

// const Footer = () => {
//   return (
//     <div className="overflow-x-hidden bg-[#232323] text-white h-auto">
      
//       {/* Newsletter Section */}
//       <div className="  mx-auto px-4 py-8 flex flex-col md:flex-row items-center md:justify-between gap-6 md:gap-0 border-b border-gray-700">
     
//           <h6 className="text-2xl sm:text-3xl md:text-[30px] font-semibold text-[#0AAEAF] mb-4 md:mb-0">Subscribe To Our Newsletter</h6>
//           {/* <p className="text-[27px]">The Zine</p> */}
       

//         <form className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
//           <input
//             type="text"
//             placeholder="Your Name*"
//             className=" flex-1 px-4 py-2 rounded text-black placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-[#0AAEAF]"
//           />
//           <input
//             type="email"
//             placeholder="Email address*"
//             className="flex-1 px-4 py-2 rounded text-black placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-[#0AAEAF]"
//           />
//           <img src="/subscribe.png"
//             type="submit"
//             className="w-1/2 sm:w-[70px] mt-2 sm:mt-0"
//           />
            
//         </form>
//          </div>
    

//       {/* Footer Links Section */}
//       <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm text-gray-300 w-full">
        
//         {/* ASB */}
//         <div>
//           <h3 className="font-semibold mb-3">ASB</h3>
//           <ul className="space-y-1">
//             <li><Link href="/about-asb">About ASB</Link></li>
//             <li><Link href="/media-center">Media Center</Link></li>
//             <li><Link href="/careers">Careers</Link></li>
//             <li><Link href="/functional-committee">Functional Committee At ASB</Link></li>
//             <li><Link href="/awards-recognition">Awards & Recognition</Link></li>
//             <li><Link href="/audited-financial-statement">Audited Financial Statement</Link></li>
//             <li><Link href="/mandatory-disclosures">Mandatory Disclosures</Link></li>
//           </ul>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="font-semibold mb-3">Quick Links</h3>
//           <ul className="space-y-1">
//             <li><Link href="/placements">Placements</Link></li>
//             <li><Link href="/online-application">Online Application</Link></li>
//             <li><Link href="/campus-visit">Campus Visit/ Virtual Tour</Link></li>
//             <li><Link href="/faqs">FAQs</Link></li>
//             <li><Link href="/blogs">Blogs/ Knowledge Center</Link></li>
//             <li><Link href="/alumni">Alumni</Link></li>
//             <li><Link href="/nirf">NIRF</Link></li>
//           </ul>
//         </div>

//         {/* Programs */}
//         <div>
//           <h3 className="font-semibold mb-3">Programs</h3>
//           <ul className="space-y-1">
//             <li><Link href="/bba">BBA</Link></li>
//             <li><Link href="/bca">BCA</Link></li>
//             <li><Link href="/bcom">B.Com</Link></li>
//             <li><Link href="/bsc-ks">B.Sc(KS)</Link></li>
//             <li><Link href="/anti-ragging">Anti-Ragging Policy & Committee</Link></li>
//             <li><Link href="/internal-complaints">Internal Complaints Committee & Policy</Link></li>
//             <li><Link href="/online-grievance">Online Grievance</Link></li>
//           </ul>
//         </div>

//         {/* Admission */}
//         <div>
//           <h3 className="font-semibold mb-3">Admission</h3>
//           <ul className="space-y-1">
//             <li><Link href="/fee-structure">Fee Structure</Link></li>
//             <li><Link href="/selection-process">Selection Process</Link></li>
//             <li><Link href="/application-process">Application Process</Link></li>
//             <li><Link href="/online-admission-test">Online Admission Test</Link></li>
//             <li><Link href="/sc-st-committee">SC/ST Committee</Link></li>
//             <li><Link href="/nasha-mukti">Nasha Mukti Abhiyan</Link></li>
//             <li><Link href="/administrative-policy">Administrative Policy</Link></li>
//           </ul>
//         </div>

//         {/* Contact Details */}
//         <div>
//           <h3 className="font-semibold mb-3">Contact Details</h3>
//           <p>Email: info@asb.edu.in</p>
//            <span className='text-lg font-bold'>Follow Us</span>
//           <div className="flex space-x-3 mt-3 text-xl">
           
            
//           </div>
//         </div>
//       </div>

//       {/* Copyright Section */}
//       <div className="bg-gray-800 text-gray-500 text-xs py-4 border-t border-gray-700">
//         copyright © 2024 ASB 
//       </div>
//       <div></div>

//     </div>
//   );
// };

// export default Footer;


import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full overflow-x-hidden bg-[#232323] text-white">
      {/* Newsletter Section */}
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-700">
        <h6 className="text-2xl sm:text-3xl md:text-[30px] font-semibold text-[#0AAEAF] text-center md:text-left">
          Subscribe To Our Newsletter
        </h6>

        <form className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          <input
            type="text"
            placeholder="Your Name*"
            className="flex-1 px-4 py-2 rounded text-black placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-[#0AAEAF]"
          />
          <input
            type="email"
            placeholder="Email address*"
            className="flex-1 px-4 py-2 rounded text-black placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-[#0AAEAF]"
          />
          <button type="submit" className="flex justify-center items-center">
            <img
              src="/subscribe.png"
              alt="Subscribe"
              className="w-[120px] sm:w-[150px] h-auto mt-2 sm:mt-0"
            />
          </button>
        </form>
      </div>

      {/* Footer Links Section */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm text-gray-300">
        {/* ASB */}
        <div>
          <h3 className="font-semibold mb-3 text-white">ASB</h3>
          <ul className="space-y-1">
            <li><Link href="/about-asb">About ASB</Link></li>
            <li><Link href="/media-center">Media Center</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/functional-committee">Functional Committee At ASB</Link></li>
            <li><Link href="/awards-recognition">Awards & Recognition</Link></li>
            <li><Link href="/audited-financial-statement">Audited Financial Statement</Link></li>
            <li><Link href="/mandatory-disclosures">Mandatory Disclosures</Link></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3 text-white">Quick Links</h3>
          <ul className="space-y-1">
            <li><Link href="/placements">Placements</Link></li>
            <li><Link href="/online-application">Online Application</Link></li>
            <li><Link href="/campus-visit">Campus Visit/ Virtual Tour</Link></li>
            <li><Link href="/faqs">FAQs</Link></li>
            <li><Link href="/blogs">Blogs/ Knowledge Center</Link></li>
            <li><Link href="/alumni">Alumni</Link></li>
            <li><Link href="/nirf">NIRF</Link></li>
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h3 className="font-semibold mb-3 text-white">Programs</h3>
          <ul className="space-y-1">
            <li><Link href="/bba">BBA</Link></li>
            <li><Link href="/bca">BCA</Link></li>
            <li><Link href="/bcom">B.Com</Link></li>
            <li><Link href="/bsc-ks">B.Sc(KS)</Link></li>
            <li><Link href="/anti-ragging">Anti-Ragging Policy & Committee</Link></li>
            <li><Link href="/internal-complaints">Internal Complaints Committee & Policy</Link></li>
            <li><Link href="/online-grievance">Online Grievance</Link></li>
          </ul>
        </div>

        {/* Admission */}
        <div>
          <h3 className="font-semibold mb-3 text-white">Admission</h3>
          <ul className="space-y-1">
            <li><Link href="/fee-structure">Fee Structure</Link></li>
            <li><Link href="/selection-process">Selection Process</Link></li>
            <li><Link href="/application-process">Application Process</Link></li>
            <li><Link href="/online-admission-test">Online Admission Test</Link></li>
            <li><Link href="/sc-st-committee">SC/ST Committee</Link></li>
            <li><Link href="/nasha-mukti">Nasha Mukti Abhiyan</Link></li>
            <li><Link href="/administrative-policy">Administrative Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3 text-white">Contact Details</h3>
          <p>Email: info@asb.edu.in</p>
          <span className="text-lg font-bold block mt-3">Follow Us</span>
          <div className="flex space-x-3 mt-3 text-xl">
            {/* Add social media icons here */}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-800 text-gray-500 text-center text-xs py-4 border-t border-gray-700">
        © 2024 ASB. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

