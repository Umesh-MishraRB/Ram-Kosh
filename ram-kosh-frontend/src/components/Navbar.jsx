import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='flex justify-between p-6 bg-[#f5ebe0] h-20 items-center border-2 font-bold'>
        <div className="logo">
          <span className='text-[#7c2d12] text-2xl'>RAM</span><span className='text-[#d4af37] text-2xl'>KOSH</span>
        </div>

        <div className="navigations">
          <ul className='flex gap-10 text-[14px]'>
            <a href="#"><li>HERITAGE</li></a>
            <a href="#"><li>DEITIES</li></a>
            <a href="#"><li>CONTACTS</li></a>
          </ul>
        </div>

        <div className="btn-login border-2 p-2 px-7 border-[#9a3412] text-[#9a3412] hover:text-white hover:bg-[#9a3412] text-[12px] duration-200">
          <button className=''>LOGIN</button>
        </div>

      </nav>
    </div>
  )
}

export default Navbar
