import React from 'react'
import Navbar from '../components/Navbar'
import Slider from "../components/Slider"
import arrow from "../assets/up-right-arrow.png"
import Lectures from "../assets/Lectures.svg"
import Notes from "../assets/notes.svg"
import Library from "../assets/library.svg"
import Calendar from "../assets/calendar.svg"
import Footer from "../components/Footer.jsx"

import { useNavigate } from 'react-router'
const Home = () => {
  const navigate = useNavigate()
  const handlebrowse = (cat) => {
    console.log(cat)
    navigate(`/category/${cat}`)
  }
  return (
    <div>

      <Navbar />

      {/* Let's Design the scroll play */}
      <Slider />
      <section>
        <div className="category-cards mt-16 mx-4 sm:mx-10 sm:flex-row gap-4 flex flex-col sm:gap-4">

          <div className="card bg-[#f5ebe0] rounded-lg w-full border transition-shadow shadow-md">

            <div className='content pt-6 py-2 px-2 '>
              <div className='font-sans font-bold text-[#823922] mb-7 text-xl'>01.</div>
              <div className='text-[#823922] font-sans text-xl font-bold mb-2'>Vivah Sanskar</div>
              <div className='text-[#57534E] text-justify '>The sacred tradition of marraige</div>
              <div className=' w-[100%] h-[1px] bg-[#57534e5b] mt-4'></div>
              <div className='flex justify-between items-center '>

                <div className='mt-4 text-[#823922] cursor-pointer' onClick={() => handlebrowse("Jyotish")}>VIEW RESOURCES</div>
                <div className='flex items-center pt-4 cursor-pointer' onClick={() => handlebrowse("Jyotish")} ><img src={arrow} alt="" /></div>

              </div>

            </div>
          </div>
          <div className="card bg-[#f5ebe0] rounded-lg w-full border transition-shadow shadow-md">

            <div className='content pt-6 py-2 px-2 '>
              <div className='font-sans font-bold text-[#823922] mb-7 text-xl'>01.</div>
              <div className='text-[#823922] font-sans text-xl font-bold mb-2'>Vivah Sanskar</div>
              <div className='text-[#57534E] text-justify '>The sacred tradition of marraige</div>
              <div className=' w-[100%] h-[1px] bg-[#57534e5b] mt-4'></div>
              <div className='flex justify-between items-center '>

                <div className='mt-4 text-[#823922] cursor-pointer' onClick={() => handlebrowse("vivah")}>VIEW RESOURCES</div>
                <div className='flex items-center pt-4 cursor-pointer' onClick={() => handlebrowse("vivah")} ><img src={arrow} alt="" /></div>

              </div>

            </div>
          </div>
          <div className="card bg-[#f5ebe0] rounded-lg w-full border transition-shadow shadow-md">

            <div className='content pt-6 py-2 px-2 '>
              <div className='font-sans font-bold text-[#823922] mb-7 text-xl'>01.</div>
              <div className='text-[#823922] font-sans text-xl font-bold mb-2'>Vivah Sanskar</div>
              <div className='text-[#57534E] text-justify '>The sacred tradition of marraige</div>
              <div className=' w-[100%] h-[1px] bg-[#57534e5b] mt-4'></div>
              <div className='flex justify-between items-center '>

                <div className='mt-4 text-[#823922] cursor-pointer' onClick={() => handlebrowse("Vratband")}>VIEW RESOURCES</div>
                <div className='flex items-center pt-4 cursor-pointer' onClick={() => handlebrowse("Vratband")} ><img src={arrow} alt="" /></div>

              </div>

            </div>
          </div>




        </div>
      </section>

      <section className='grid-cols-1 lg:gap-8 gap-8 my-14 lg:my-[110px] grid lg:grid-cols-2 lg:px-4 '>
        <div className="card card-1  border-2 flex flex-col mx-4 sm:mx-1 transform  p-6 sm:p-10 bg-white border-t-4 border-t-[#D4AF37] rounded-sm group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
          <span className='mb-4 '><img src={Lectures} alt="Learn" width="48px" className=' group-hover:scale-110 duration-500' /></span>
          <span className='font-bold font-sans text-2xl mb-4'>Lectures</span>
          <span className='text-[#57534E]'>Unique Aarti and Archana Library associated with strict adherence to vedic traditions.</span>
          <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>
        </div>

        <div className="card card-2 border-2 flex flex-col mx-4 sm:mx-1 transform  p-6 sm:p-10 bg-white border-t-4 border-t-[#823922] rounded-sm  group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
          <span className='mb-4 '><img src={Notes} alt="Learn" width="48px" className='group-hover:scale-110 duration-500' /></span>
          <span className='font-bold font-sans text-2xl mb-4'>Notes</span>
          <span className='text-[#57534E]'>Sanskrit classes, scripture study, and cultural education for the next generation.</span>
          <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>

        </div>

        <div className="card card-3 border-2 flex flex-col mx-4 sm:mx-1 transform  p-6 sm:p-10 bg-white border-t-4 border-t-[#D4AF37] rounded-sm  group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
          <span className='mb-4 '><img src={Library} alt="Learn" width="48px" className='group-hover:scale-110 duration-500' /></span>
          <span className='font-bold font-sans text-2xl mb-4'>Your Library</span>
          <span className='text-[#57534E]'>A place for gatherings, satsang, and selfless service (Seva) to strengthen our bonds.</span>
          <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>

        </div>
        <div className="card card-3 border-2 flex flex-col mx-4 sm:mx-1 transform  p-6 sm:p-10 bg-white border-t-4 border-t-[#D4AF37] rounded-sm  group cursor-pointer hover:translate-y-[-12px] transition-all shadow-2xl duration-500">
          <span className='mb-4 '><img src={Calendar} alt="Learn" width="48px" className='group-hover:scale-110 duration-500' /></span>
          <span className='font-bold font-sans text-2xl mb-4'>Calendar/Panchaang</span>
          <span className='text-[#57534E]'>A place for gatherings, satsang, and selfless service (Seva) to strengthen our bonds.</span>
          <div className='group-hover:w-[92%] w-[12%] hover:h-[1px] h-[1px] bg-[#5b5b5b4a] mt-4 duration-1000 ' ></div>

        </div>
      </section>
      <section className='bg-[#1c1917] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] flex justify-center items-center px-4'>

        <div className='py-14 sm:py-20 text-white flex flex-col items-center w-full md:w-3/4 lg:w-1/2 text-center font-sans font-bold'>
          <div className='border-[1px] border-[#D4AF37] py-2 px-6 rounded-full w-fit my-7 text-[12px] text-[#D4AF37]'>VERSE OF THE DAY</div>
          <div className='font-devanagari text-[28px] sm:text-[40px] lg:text-[60px] '>"होइहि सोइ जो राम रचि राखा। को करि तर्क बढ़ावै साखा॥
          </div>
          <div className='my-7 flex p-4 items-center gap-2'>
            <div className='w-8 h-[1px] bg-[#D4AF37] '></div>
            <span className='text-[#FED7AA] text-[12px] sm:text-base'>RAMCHARITMANAS</span>
            <div className='w-8 h-[1px] bg-[#D4AF37]'></div >
          </div>
        </div>
      </section>
      <Footer />

    </div>

  )
}

export default Home
