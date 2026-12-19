import React from 'react'
import { PlayIcon, PdfIcon, ExternalIcon, SearchIcon } from './icons'

export const SectionHeader = ({ title, meta, query, onQuery, placeholder }) => (
  <div className="sec-head">
    <div>
      <h2 className="sec-title">{title}</h2>
      <p className="sec-meta">{meta}</p>
    </div>
    {onQuery && (
      <label className="sec-search">
        <SearchIcon size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
      </label>
    )}
  </div>
)

// Opens the in-page player
export const VideoCard = ({ video, onPlay }) => (
  <button type="button" className="card video-card" onClick={() => onPlay(video)}>
    <span className="thumb">
      <img
        src={video.poster}
        alt=""
        loading="lazy"
        onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
      />
      <span className="thumb-play">
        <PlayIcon size={26} />
      </span>
    </span>
    <span className="card-body">
      <span className="card-title">{video.title}</span>
      <span className="card-sub">
        Lecture {video.number}, {video.subject}
      </span>
    </span>
  </button>
)

// Opens the PDF in a new browser tab
export const NoteCard = ({ note }) => (
  <a
    className="card note-card"
    href={note.url}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${note.title}, opens PDF in a new tab`}
  >
    <span className="note-icon">
      <PdfIcon size={34} />
    </span>
    <span className="card-body">
      <span className="card-title">{note.title}</span>
      <span className="card-sub">{note.subject}</span>
      <span className="card-desc">{note.description}</span>
      <span className="card-action">
        Open PDF <ExternalIcon size={15} />
      </span>
    </span>
  </a>
)

export const Empty = ({ children }) => <p className="empty">{children}</p>
