import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import "../index.css"
import L from "../assets/learning.svg"
import N from "../assets/namaskar.svg"
import C from "../assets/community.svg"
import G from "../assets/ganesh.png"
import S from "../assets/shiv-sambhu.png"
import R from "../assets/ramdarbar.png"
import K from "../assets/MaaKaali.png"
import H from "../assets/Hanumanji.png"

import Footer from '../components/Footer'


const Landing = () => {


  const [viewstate, setviewState] = useState(false)

  const handleView = () => {
    setviewState(!viewstate)
  }

  return (
    <>
      <Navbar />
      <main className='overflow-x-hidden'>
        <section className='flex flex-col lg:flex-row lg:gap-10' id=''>
          {/* The first part of the section containing the content  */}
          <div className="content w-full lg:w-[40%] bg-[#823922] pb-14 lg:pb-0">
            <div className='h-24 sm:h-40 lg:h-80'></div>
            <div className="line-decor w-16 h-1 bg-[#d4af37] m-6 mx-6 sm:mx-12 lg:mx-12 xl:mx-20 2xl:mx-28"></div>
            <div className="content flex flex-col mx-6 sm:mx-12 lg:mx-12 xl:mx-20 2xl:mx-28">
              <div className="tags text-shadow flex flex-col ">

                <span className='text-[#D4AF37] text-[14px] font-bold my-3 font-sans'>E S T. 2026</span>
                <span className='text-[#F5F0EB] text-[48px] leading-[60px] sm:text-[60px] sm:leading-[75px] lg:text-[48px] lg:leading-[60px] xl:text-[60px] xl:leading-[75px] 2xl:text-[72px] 2xl:leading-[90px] font-bold font-sans text-shadow '>Wisdom</span>
                <span className='text-[#FED7AA] text-[48px] leading-[60px] sm:text-[60px] sm:leading-[75px] lg:text-[48px] lg:leading-[60px] xl:text-[60px] xl:leading-[75px] 2xl:text-[72px] 2xl:leading-[90px] font-bold font-sans'>Dharma</span>
                <div className='flex gap-5'>
                  <span className='text-[#F5F0EB] text-[48px] leading-[60px] sm:text-[60px] sm:leading-[75px] lg:text-[48px] lg:leading-[60px] xl:text-[60px] xl:leading-[75px] 2xl:text-[72px] 2xl:leading-[90px] font-bold font-sans'>&</span>
                  <span className='text-[#F5F0EB] text-[48px] leading-[60px] sm:text-[60px] sm:leading-[75px] lg:text-[48px] lg:leading-[60px] xl:text-[60px] xl:leading-[75px] 2xl:text-[72px] 2xl:leading-[90px] font-bold font-sans'>Eternity</span>
                </div>

              </div>


              <span className='text-base sm:text-lg mt-10 max-w-sm leading-relaxed font-light text-[#e6c9b1]'>A timeless collection of sacred knowledge, ancient scriptures, and traditions that carry the essence of Sanatan Dharma.</span>
              <div className='flex gap-2 mt-10 items-center group cursor-pointer'>

                <a href="#"><span className=' text-[#F5F0EB] text-[14px] sm:text-[16px] font-bold group-hover:text-[#D4AF37] transition-colors duration-300'>WELCOME TO RAMKOSH</span></a> <span className='w-16 h-[2px] bg-[#F5F0EB] group-hover:bg-[#D4AF37] transition-colors duration-300'></span>

              </div>

            </div>

          </div>

          {/* The second part of the section consists of the image as the background */}
          <div className="image w-full lg:w-[60%] ">
            <div className="shiv h-[450px] sm:h-96 lg:h-auto ">
              <img src="./ramkosh-landing-image.png" alt="shiv-img" className='w-full h-full object-cover grayscale-[20%] sepia-[10%] contrast-125' />
            </div>
          </div>
        </section>


        {/* Beginning of the second section  */}
        <section className='flex flex-col lg:flex-row gap-8 lg:gap-0 my-14 lg:my-[110px] '>
          <div className="card card-1  border-2 flex flex-col mx-4 sm:mx-7 p-6 sm:p-10 bg-white border-t-4 border-t-[#D4AF37] rounded-sm group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
            <span className='mb-4 '><img src={N} alt="Learn" width="48px" className=' group-hover:scale-110 duration-500' /></span>
            <span className='font-bold font-sans text-2xl mb-4'>Worship</span>
            <span className='text-[#57534E]'>Unique Aarti and Archana Library associated with strict adherence to vedic traditions.</span>
            <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>
          </div>

          <div className="card card-2 border-2 flex flex-col mx-4 sm:mx-7 p-6 sm:p-10 bg-white border-t-4 border-t-[#823922] rounded-sm  group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
            <span className='mb-4 '><img src={L} alt="Learn" width="48px" className='group-hover:scale-110 duration-500' /></span>
            <span className='font-bold font-sans text-2xl mb-4'>Learning</span>
            <span className='text-[#57534E]'>Sanskrit classes, scripture study, and cultural education for the next generation.</span>
            <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>

          </div>

          <div className="card card-3 border-2 flex flex-col mx-4 sm:mx-7 p-6 sm:p-10 bg-white border-t-4 border-t-[#D4AF37] rounded-sm  group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
            <span className='mb-4 '><img src={C} alt="Learn" width="48px" className='group-hover:scale-110 duration-500' /></span>
            <span className='font-bold font-sans text-2xl mb-4'>Community</span>
            <span className='text-[#57534E]'>A place for gatherings, satsang, and selfless service (Seva) to strengthen our bonds.</span>
            <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>

          </div>
        </section>

        {/* Beginning of third section  */}
        <section className='bg-[#1c1917] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] flex justify-center items-center px-4'>

          <div className='py-14 sm:py-20 text-white flex flex-col items-center w-full md:w-3/4 lg:w-1/2 text-center font-sans font-bold'>
            <div className='border-[1px] border-[#D4AF37] py-2 px-6 rounded-full w-fit my-7 text-[12px] text-[#D4AF37]'>VERSE OF THE DAY</div>
            <div className='font-sans text-[28px] sm:text-[40px] lg:text-[60px] '>"You are what your deep, driving desire is. "</div>
            <div className='my-7 flex p-4 items-center gap-2'>
              <div className='w-8 h-[1px] bg-[#D4AF37] '></div>
              <span className='text-[#FED7AA] text-[12px] sm:text-base'>BRIHADARANYAKA UPANISHAD</span>
              <div className='w-8 h-[1px] bg-[#D4AF37]'></div >
            </div>
          </div>
        </section>

        {/* beginning of fourth section */}
        <section className='my-12 sm:my-[80px] mx-4 sm:mx-7 '>
          <div className='text-[32px] sm:text-[48px] font-sans font-bold mb-4'>
            Our Deities
          </div>
          <div className='flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between'>
            <span>Sanctified murtis radiating grace and blessings.</span>
            <div className='flex items-center relative gap-2'>
              <span className='text-[#9a3412] font-sans font-bold cursor-pointer' onClick={handleView}>VIEW ALL</span>
              <div className='w-5 h-[1px] bg-[#9a3412] inline-flex gap-0'></div>
              <span className='text-[#9a3412] font-sans absolute top-[-1.7px] left-[94px]'>&gt;</span>
            </div>
          </div>
          <div className="list-bhagwan my-10 lg:my-[64px]">
            {/* <div className='list-deities flex flex-col sm:flex-row sm:flex-wrap gap-8'> */}
            <div className="list-deities grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

              <div className="card deity-1 lg:flex-1 min-w-0">
                <div className='relative overflow-hidden w-full h-[320px] sm:h-[400px] mb-4 group'>
                  <img src={G} alt="ganesh" className='class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"' />
                  <div className='absolute top-0 w-full h-[320px] sm:h-[400px] hover:bg-black hover:opacity-40 transitiona-all duration-500'></div>
                </div>
                <div className="card-content deity-1 flex flex-col">
                  <span className='font-bold font-sans text-[24px] text-[#1C1917]'>Lord Ganesha</span>
                  <span className='font-bold font-sans text-[14px] text-[#D4AF37]'>REMOVER OF OBSTACLES</span>
                </div>
              </div>


              <div className="card deity-1 lg:flex-1 min-w-0 transform lg:translate-y-10">
                <div className='relative overflow-hidden w-full h-[320px] sm:h-[400px] mb-4 group'>
                  <img src={S} alt="ganesh" className='class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"' />
                  <div className='absolute top-0 w-full h-[320px] sm:h-[400px] hover:bg-black hover:opacity-40 transitiona-all duration-500'></div>
                </div>
                <div className="card-content deity-1 flex flex-col">
                  <span className='font-bold font-sans text-[24px] text-[#1C1917]'>Lord Shiva</span>
                  <span className='font-bold font-sans text-[14px] text-[#D4AF37]'>THE DESTROYER</span>
                </div>
              </div>

              <div className="card deity-1 lg:flex-1 min-w-0">
                <div className='relative overflow-hidden w-full h-[320px] sm:h-[400px] mb-4 group'>
                  <img src={R} alt="ganesh" className='class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"' />
                  <div className='absolute top-0 w-full h-[320px] sm:h-[400px] hover:bg-black hover:opacity-40 transitiona-all duration-500'></div>
                </div>
                <div className="card-content deity-1 flex flex-col">
                  <span className='font-bold font-sans text-[24px] text-[#1C1917]'>Shri Sitaram</span>
                  <span className='font-bold font-sans text-[14px] text-[#D4AF37]'>THE SUPREME BEING</span>
                </div>
              </div>

              {viewstate && <>
                <div className="card deity-1 lg:flex-1 min-w-0">
                  <div className='relative overflow-hidden w-full h-[320px] sm:h-[400px] mb-4 group'>
                    <img src={K} alt="ganesh" className='class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"' />
                    <div className='absolute top-0 w-full h-[320px] sm:h-[400px] hover:bg-black hover:opacity-40 transitiona-all duration-500'></div>
                  </div>
                  <div className="card-content deity-1 flex flex-col">
                    <span className='font-bold font-sans text-[24px] text-[#1C1917]'>Maa Kaalratri</span>
                    <span className='font-bold font-sans text-[14px] text-[#D4AF37]'>THE DEVOURER OF TIME</span>
                  </div>
                </div>

                <div className="card deity-1 lg:flex-1 min-w-0 lg:transform translate-y-10">
                  <div className='relative overflow-hidden w-full h-[320px] sm:h-[400px] mb-4 group'>
                    <img src={H} alt="ganesh" className='class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"' />
                    <div className='absolute top-0 w-full h-[320px] sm:h-[400px] hover:bg-black hover:opacity-40 transitiona-all duration-500'></div>
                  </div>
                  <div className="card-content deity-1 flex flex-col">
                    <span className='font-bold font-sans text-[24px] text-[#1C1917]'>Lord Hanuman</span>
                    <span className='font-bold font-sans text-[14px] text-[#D4AF37]'>THE EMBODIMENT OF DEVOTION</span>
                  </div>


                </div>
              </>}






            </div>
          </div>
        </section>
     
        
                  <Footer/>
      </main>
    </>
  )
}
export default Landing