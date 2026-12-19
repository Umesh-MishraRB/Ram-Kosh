import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className="line w-full h-3 bg-[#9a3412]"></div>
        <footer className='bg-[#1c1917] flex flex-col pb-12 md:pb-24 '>
          <div className='pt-14 md:pt-20 px-6 md:px-0 flex flex-col md:flex-row gap-10 md:gap-0 md:justify-around'>
            <div className='flex flex-col w-full sm:w-80'>

              <div className='flex mb-4'>
                <span className='text-[#ffff] text-2xl font-sans font-bold'>RAM</span><span className='text-[#d4af37] text-2xl font-bold font-sans'>KOSH</span>
              </div>

              <span className='text-[#D6D3D1]'>Preserving ancient traditions and fostering spiritual growth in the modern world.</span>
            </div>

            <div className='flex flex-col'>
              <span className='text-[#ffff] text-[18px] font-sans font-bold mb-4' >Explore</span>
              <span className='text-[#D6D3D1] leading-7 hover:text-yellow-500  transition-all duration-500'>Our History</span><span className='text-[#D6D3D1] leading-7 hover:text-yellow-500 transition-all duration-500'>Panchang</span><span className='text-[#D6D3D1] leading-7 hover:text-yellow-500 transition-all duration-500'>Calendar</span><span className='text-[#D6D3D1] leading-7 hover:text-yellow-500 transition-all duration-500'>About Us</span>
            </div>

            <div className=''>
              <div className='mb-4'><span className='text-[#ffff] text-[18px] font-sans font-bold mb-4' >Newsletter</span></div>
              <div><input type="text" placeholder='Your Email Address' className='bg-[#292524] placeholder:font-sans py-4 px-4 w-full sm:w-72 mb-4 focus:outline-yellow-600 focus:outline-none focus:outline-[1px] text-white' /></div>
              <div className='w-full sm:w-[289px] bg-[#9a3412] text-center py-4 text-white font-bold text-[12px] '>SUBSCRIBE</div>
            </div>
          </div>

          <div className=' h-[1px] bg-[#292524] mt-12 md:mt-16 mx-6 md:mx-[48px] mb-8'></div>

          <div className='mx-6 md:mx-[48px] text-[#57534E] text-[12px]'><span>&copy; 2026 Ramkosh. All rights reserved <a href="https://www.linkedin.com/in/umesh-kumar-mishra-b477a2349/" target='_blank'><span className='text-[#D4AF37]'>Developed by Umesh Kumar Mishra</span></a></span></div>

        </footer>
      
    </div>
  )
}

export default Footer
