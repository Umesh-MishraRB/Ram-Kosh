import React, { useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import VideoPlayer from '../components/VideoPlayer'
import Lectures from '../components/sections/Lectures'
import Notes from '../components/sections/Notes'
import Library from '../components/sections/Library'
import Calendar from '../components/sections/Calendar'
import { lectures } from '../data/sampleData'
import './Category.css'

const SECTIONS = {
  lectures: Lectures,
  notes: Notes,
  library: Library,
  calendar: Calendar,
}

const Category = () => {
  const { cat_name } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [video, setVideo] = useState(null) // the lecture currently open in the player

  // Lectures is the default whenever a category is opened
  const tab = searchParams.get('tab')
  const active = SECTIONS[tab] ? tab : 'lectures'
  const Section = SECTIONS[active]

  const title = (cat_name || '').replace(/[-_]/g, ' ')

  return (
    <div>
      <Navbar />
      <Sidebar active={active} onSelect={(key) => setSearchParams({ tab: key })} />

      <div className="cat-page">
        <main className="cat-main">
          <h1 className="cat-title">{title}</h1>
          <Section onPlay={setVideo} />
        </main>
        <Footer />
      </div>

      {video && (
        <VideoPlayer
          video={video}
          playlist={lectures}
          onClose={() => setVideo(null)}
          onSelect={setVideo}
        />
      )}
    </div>
  )
}

export default Category
