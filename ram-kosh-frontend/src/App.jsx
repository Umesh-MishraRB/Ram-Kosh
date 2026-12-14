import { useState } from 'react'
import Landing from "./pages/Landing"
import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'

function App() {


  return (
    <>
      <BrowserRouter>
        <div className='bg-[#f5f0eb] min-h-screen w-full'>
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>
        </div>
      </BrowserRouter>

    </>
  )
}

export default App
