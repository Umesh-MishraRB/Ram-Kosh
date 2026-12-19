import React from 'react'
import { useParams } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'

const Category = () => {
  const paramdata = useParams()
  console.log(paramdata)

  return (
    <div>
      <Navbar />
      <Sidebar />

      <main className="category-content">
        {`My name is category ${paramdata.cat_name}`}
      </main>
      
    </div>
  )
}

export default Category