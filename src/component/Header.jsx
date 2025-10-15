


"use client"; // 🔹 Important: Next.js me useState aur hooks sirf client components me chalega, isliye "use client" add kiya

import Link from 'next/link';
import React, { useState } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'; // 🔹 Added X icon for closing mobile menu

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false); // 🔹 useState for toggling mobile menu
const [aboutOpen, setAboutOpen] = useState(false); 
  return (

    <>
    <header className='fixed top-0 left-0 right-0 w-full z-50'>

      {/* ----------------- Top black bar (desktop only) ----------------- */}
      <div className="hidden md:flex justify-between items-center bg-black text-white text-sm h-[46px] px-16">
        {/* Left side links */}
        <div className="flex gap-5">
          <a href="#">Blog</a>
          <a href="#">Press Room</a>
          <a href="#">LMS</a>
          <a href="#">IQAC</a>
        </div>

        {/* Right side icons */}
        <div className="flex gap-5 items-center">
          <img src="/image31.png" className="w-[108px] h-7" alt="student of the year" />
          <img src="/image32.png" className="w-25 h-7" alt="course" />
          <img src="/phone-call.png" className="w-5 h-5" alt="phone" />
          <img src="/mail.png" className="w-5 h-5" alt="mail" />
          <img src="/search1.png" className="w-5 h-5" alt="search" />
        </div>
      </div>

      {/* ----------------- Main header with logo & nav ----------------- */}
      <div className="flex items-center h-[100px] bg-white px-5 md:px-16">
        {/* Logo */}
        <div className="flex-shrink-0">
          {/* 🔹 flex-shrink-0 ensures logo never shrinks on small screens */}
          <img src="/asb.png" className="w-auto h-14 md:h-16 object-contain" alt="ASB Logo" />
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex flex-1 justify-evenly items-center text-xl md:text
         text-black mx-4">
          <Link href="/about">About Us</Link>
          <Link href="/director">Director</Link>
          <Link href="/governer">Governer</Link>
          <Link href="/management">EDIC</Link>
          <Link href="/council">Council</Link>
          <Link href="/campus">Campus</Link>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center ml-auto">
          {/* 🔹 ml-auto pushes hamburger to the right side */}
          <button onClick={() => setMenuOpen(true)} className="focus:outline-none">
            <Menu className="w-7 h-7 text-black" />
          </button>
        </div>
      </div>

      {/* ----------------- Mobile Menu Overlay ----------------- */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col h-screen overflow-y-auto animate-slideDown">
          {/* 🔹 fixed inset-0 makes menu full screen */}
          
          {/* Top bar inside mobile menu with logo & close */}
          <div className="flex justify-between items-center h-[100px] px-5 ">
            <img src="/asb.png" className="h-14 w-auto object-contain" alt="ASB Logo" />
            <button onClick={() => setMenuOpen(false)} className="focus:outline-none">
              <X className="w-8 h-8 text-black" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col mt-10 px-5 space-y-6 text-lg">

            <div>
                <button 
                  onClick={() => setAboutOpen(!aboutOpen)} 
                  className="flex  w-full items-start focus:outline-none"
                >
                  About Us
                  <ChevronRight className={`ml-2 transition-transform ${aboutOpen ? "rotate-90" : ""}`} />
                </button>

                {aboutOpen && (
                  <ul className="pl-4 mt-2 space-y-2">
                     <li>
                      <Link href="/about" onClick={() => setMenuOpen(false)}>About asb</Link>
                    </li>
                    <li>
                      <Link href="/about/asb" onClick={() => setMenuOpen(false)}>ASB Philosophy</Link>
                    </li>
                    <li>
                      <Link href="/about/legacy" onClick={() => setMenuOpen(false)}>Our Legacy</Link>
                    </li>
                    <li>
                      <Link href="/about/council" onClick={() => setMenuOpen(false)}>Governing Council</Link>
                    </li>
                    <li>
                      <Link href="/about/governance" onClick={() => setMenuOpen(false)}>E-Governance Policy</Link>
                    </li>
                    <li>
                      <Link href="/about/audit" onClick={() => setMenuOpen(false)}>Green Audit Report</Link>
                    </li>
                    <li>
                      <Link href="/about/ssr" onClick={() => setMenuOpen(false)}>NAAC-ASB-SSR</Link>
                    </li>
                  </ul>
                )}
              </div>

            {/* <Link href="/about" onClick={() => setMenuOpen(false)}>About Us</Link> */}
            <Link href="/director" onClick={() => setMenuOpen(false)}>Director</Link>
            <Link href="/governer" onClick={() => setMenuOpen(false)}>Governer</Link>
            <Link href="/management" onClick={() => setMenuOpen(false)}>EDIC</Link>
            <Link href="/council" onClick={() => setMenuOpen(false)}>Council</Link>
            <Link href="/campus" onClick={() => setMenuOpen(false)}>Campus</Link>
          </nav>
        </div>
      )}
    </header>
     <div className="h-[100px] md:h-[146px]"></div>
    </>
  );
};

export default Header;
