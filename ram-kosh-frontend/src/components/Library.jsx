import React, { useState } from 'react'
import { SectionHeader, VideoCard, NoteCard, Empty } from '../Cards'
import { lectures, notes, library } from '../../data/sampleData'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'video', label: 'Videos' },
  { key: 'pdf', label: 'PDFs' },
]

const Library = ({ onPlay }) => {
  const [filter, setFilter] = useState('all')

  const items = library
    .filter((entry) => filter === 'all' || entry.type === filter)
    .map((entry) => ({
      ...entry,
      data:
        entry.type === 'video'
          ? lectures.find((l) => l.id === entry.id)
          : notes.find((n) => n.id === entry.id),
    }))
    .filter((entry) => entry.data)

  return (
    <section aria-label="My Library">
      <SectionHeader title="My Library" meta={`${items.length} saved ${items.length === 1 ? 'item' : 'items'}`} />

      <div className="chips" role="group" aria-label="Filter saved items">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`chip ${filter === f.key ? 'is-on' : ''}`}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <Empty>Nothing saved here yet.</Empty>
      ) : (
        <div className="grid">
          {items.map((entry) =>
            entry.type === 'video' ? (
              <VideoCard key={`v-${entry.id}`} video={entry.data} onPlay={onPlay} />
            ) : (
              <NoteCard key={`n-${entry.id}`} note={entry.data} />
            )
          )}
        </div>
      )}
    </section>
  )
}

export default Library
