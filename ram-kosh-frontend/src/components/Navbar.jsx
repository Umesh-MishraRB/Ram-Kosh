import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

const Navbar = () => {
  const [open, setOpen] = useState(false)
   
  const [isLoggedIn, setIsLoggedIn] = useState(
    ()=>{
      return localStorage.getItem("isLoggedIn") === 'true'
    }
  )
  const navigate = useNavigate()


  const handleLoginSim = () => {
   if (isLoggedIn) {
      // Logout
      localStorage.setItem('isLoggedIn', 'false')
      // setIsLoggedIn(false)
      navigate('/')
    } else {
      // Login
      localStorage.setItem('isLoggedIn', 'true')
      // setIsLoggedIn(true)
      navigate('/home')
    }

    setOpen(false)
  }
 


  return (
    <nav className='flex justify-between p-4 sm:p-6 bg-[#f5ebe0] h-20 items-center border-2 font-bold sticky top-0 z-10'>
      <div className="logo cursor-pointer" onClick={()=>{
        navigate("/home")
      }}>
        <span className='text-[#7c2d12] text-2xl'>RAM</span><span className='text-[#d4af37] text-2xl'>KOSH</span>
      </div>
 
      <div className="navigations hidden md:block">
        <ul className='flex gap-6 lg:gap-10 text-[14px]'>
          <a href="#"><li>{isLoggedIn ? 'HOME' : 'HERITAGE'}</li></a>
          <a href="#"><li>{isLoggedIn ? 'ABOUT US' : 'DEITIES'}</li></a>
          <a href="#"><li>CONTACTS</li></a>
        </ul>
      </div>

      <div className="btn-login hidden md:block border-2 p-2 px-7 border-[#9a3412] text-[#9a3412] hover:text-white hover:bg-[#9a3412] text-[12px] duration-200 cursor-pointer"  onClick={handleLoginSim}>
        <button>{isLoggedIn ? 'LOGOUT' : 'LOGIN'}</button>
      </div>

      {/* Hamburger button (visible below md) */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className='md:hidden relative w-10 h-10 flex items-center justify-center border-2 border-[#9a3412] hover:bg-[#9a3412]/10 duration-200'
      >
        <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-[6px]'}`}></span>
        <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}></span>
        <span className={`absolute h-[2px] w-5 bg-[#7c2d12] transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-[6px]'}`}></span>
      </button>

      {/* Mobile menu panel */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-[#f5ebe0] border-x-2 border-b-2 border-[#9a3412]/30 overflow-hidden transition-all duration-500 ${open ? 'max-h-80 border-t-4 border-t-[#d4af37]' : 'max-h-0 border-0'}`}>
        <ul className='flex flex-col px-6 text-[14px]'>
          <li className='border-b border-[#7c2d12]/15'>
            <a href="#" onClick={() => setOpen(false)} className='block py-4 text-[#7c2d12] hover:text-[#d4af37] duration-200'>{isLoggedIn ? 'HOME' : 'HERITAGE'}</a>
          </li>
          <li className='border-b border-[#7c2d12]/15'>
            <a href="#" onClick={() => setOpen(false)} className='block py-4 text-[#7c2d12] hover:text-[#d4af37] duration-200'>{isLoggedIn ? 'ABOUT US' : 'DEITIES'}</a>
          </li>
          <li>
            <a href="#" onClick={() => setOpen(false)} className='block py-4 text-[#7c2d12] hover:text-[#d4af37] duration-200'>CONTACTS</a>
          </li>
        </ul>
        <div className='px-6 pb-6'>
          <button
            className='w-full border-2 p-2 border-[#9a3412] text-[#9a3412] hover:text-white hover:bg-[#9a3412] text-[12px] duration-200'
            onClick={handleLoginSim}
          >
            {isLoggedIn ? 'LOGOUT' : 'LOGIN'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar