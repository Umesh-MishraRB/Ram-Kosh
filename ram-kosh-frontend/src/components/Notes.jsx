import React, { useState } from 'react'
import { SectionHeader, NoteCard, Empty } from '../Cards'
import { notes } from '../../data/sampleData'

const Notes = () => {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const list = notes.filter((n) => `${n.title} ${n.subject}`.toLowerCase().includes(q))

  return (
    <section aria-label="Notes">
      <SectionHeader
        title="Notes"
        meta={`${list.length} ${list.length === 1 ? 'PDF' : 'PDFs'}, each opens in a new tab`}
        query={query}
        onQuery={setQuery}
        placeholder="Search notes"
      />
      {list.length === 0 ? (
        <Empty>No notes match “{query}”. Try a subject name instead.</Empty>
      ) : (
        <div className="grid grid-wide">
          {list.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Notes
