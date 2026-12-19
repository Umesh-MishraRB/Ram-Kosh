import React, { useMemo, useState } from 'react'
import { SectionHeader, Empty } from '../Cards'
import { ChevronLeftIcon, ChevronRightIcon, PlayIcon, ExternalIcon } from '../icons'
import { lectures, notes, getEvents, toDateKey, fromDateKey } from '../../data/sampleData'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const TYPE_LABEL = { lecture: 'Lecture', note: 'Notes', exam: 'Exam', deadline: 'Deadline' }

const Calendar = ({ onPlay }) => {
  const today = new Date()
  const todayKey = toDateKey(today)

  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selected, setSelected] = useState(todayKey)

  const events = useMemo(() => getEvents(), [])
  const byDate = useMemo(() => {
    const map = {}
    events.forEach((e) => {
      ;(map[e.date] = map[e.date] || []).push(e)
    })
    Object.values(map).forEach((list) => list.sort((a, b) => a.time.localeCompare(b.time)))
    return map
  }, [events])

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const firstDow = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const monthLabel = cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
  const selectedLabel = fromDateKey(selected).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const dayEvents = byDate[selected] || []

  const shiftMonth = (delta) => setCursor(new Date(year, month + delta, 1))
  const goToday = () => {
    setCursor(new Date(today.getFullYear(), today.getMonth(), 1))
    setSelected(todayKey)
  }

  const renderAction = (ev) => {
    if (ev.type === 'lecture') {
      const video = lectures.find((l) => l.id === ev.ref)
      return video ? (
        <button type="button" className="ev-action" onClick={() => onPlay(video)}>
          <PlayIcon size={14} /> Watch
        </button>
      ) : null
    }
    if (ev.type === 'note') {
      const note = notes.find((n) => n.id === ev.ref)
      return note ? (
        <a className="ev-action" href={note.url} target="_blank" rel="noopener noreferrer">
          Open PDF <ExternalIcon size={14} />
        </a>
      ) : null
    }
    return null
  }

  return (
    <section aria-label="Calendar">
      <SectionHeader title="Calendar" meta={`${events.length} upcoming and recent events`} />

      <div className="cal">
        <div className="cal-month">
          <div className="cal-nav">
            <h3 className="cal-label" aria-live="polite">{monthLabel}</h3>
            <div className="cal-nav-btns">
              <button type="button" className="icon-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                <ChevronLeftIcon size={20} />
              </button>
              <button type="button" className="chip" onClick={goToday}>Today</button>
              <button type="button" className="icon-btn" onClick={() => shiftMonth(1)} aria-label="Next month">
                <ChevronRightIcon size={20} />
              </button>
            </div>
          </div>

          <div className="cal-grid" role="grid" aria-label={monthLabel}>
            {WEEKDAYS.map((d) => (
              <div key={d} className="cal-dow" role="columnheader">{d}</div>
            ))}
            {cells.map((day, i) => {
              if (day === null) return <div key={`b${i}`} className="cal-cell is-blank" />
              const key = toDateKey(new Date(year, month, day))
              const list = byDate[key] || []
              const cls = ['cal-cell', key === todayKey && 'is-today', key === selected && 'is-selected']
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={key}
                  type="button"
                  className={cls}
                  onClick={() => setSelected(key)}
                  aria-pressed={key === selected}
                  aria-label={`${day} ${monthLabel}${list.length ? `, ${list.length} ${list.length === 1 ? 'event' : 'events'}` : ''}`}
                >
                  <span className="cal-num">{day}</span>
                  <span className="cal-dots">
                    {list.slice(0, 3).map((e) => (
                      <span key={e.id} className={`dot dot-${e.type}`} />
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="cal-agenda">
          <h3 className="cal-label">{selectedLabel}</h3>
          {dayEvents.length === 0 ? (
            <Empty>Nothing scheduled. Pick another day, or watch a lecture from the Lectures tab.</Empty>
          ) : (
            <ul className="agenda-list">
              {dayEvents.map((ev) => (
                <li key={ev.id} className="agenda-item">
                  <span className="ev-time">{ev.time}</span>
                  <span className="ev-main">
                    <span className="ev-title">{ev.title}</span>
                    <span className={`ev-tag tag-${ev.type}`}>{TYPE_LABEL[ev.type]}</span>
                  </span>
                  {renderAction(ev)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

export default Calendar
