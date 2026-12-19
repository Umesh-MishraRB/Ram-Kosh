import { useState } from 'react'
import Landing from "./pages/Landing"
import Home from "./pages/Home"
import Category from "./pages/Category"
import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'

function App() {


  return (
    <>
      <BrowserRouter>
        <div className='bg-[#f5f0eb] min-h-screen w-full'>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/category/:cat_name" element={<Category />} />

            
          </Routes>
        </div>
      </BrowserRouter>

    </>
  )
}

export default App
