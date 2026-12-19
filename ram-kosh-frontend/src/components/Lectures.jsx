import React, { useState } from 'react'
import { SectionHeader, VideoCard, Empty } from '../Cards'
import { lectures } from '../../data/sampleData'

const Lectures = ({ onPlay }) => {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const list = lectures.filter((l) => `${l.title} ${l.subject}`.toLowerCase().includes(q))

  return (
    <section aria-label="Lectures">
      <SectionHeader
        title="Lectures"
        meta={`${list.length} ${list.length === 1 ? 'video' : 'videos'}`}
        query={query}
        onQuery={setQuery}
        placeholder="Search lectures"
      />
      {list.length === 0 ? (
        <Empty>No lectures match “{query}”. Try a subject name instead.</Empty>
      ) : (
        <div className="grid">
          {list.map((video) => (
            <VideoCard key={video.id} video={video} onPlay={onPlay} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Lectures
