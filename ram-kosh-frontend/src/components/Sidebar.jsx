import React, { useState, useEffect } from 'react'
import './Sidebar.css'

const Icon = ({ children }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const items = [
  {
    key: 'lectures',
    label: 'Lectures',
    icon: (
      <Icon>
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M10 9.5l4 2.5-4 2.5z" />
        <path d="M8 21h8" />
      </Icon>
    ),
  },
  {
    key: 'notes',
    label: 'Notes',
    icon: (
      <Icon>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6M9 17h4" />
      </Icon>
    ),
  },
  {
    key: 'library',
    label: 'My Library',
    icon: (
      <Icon>
        <path d="M4 4v16" />
        <path d="M9 4v16" />
        <path d="M14.5 5.5l4-1 2 15-4 1z" />
      </Icon>
    ),
  },
  {
    key: 'calendar',
    label: 'Calendar',
    icon: (
      <Icon>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </Icon>
    ),
  },
]

const Sidebar = ({ active = 'lectures', onSelect }) => {
  const [open, setOpen] = useState(false)

  // Measure the real navbar height so the sidebar always starts right below it
  useEffect(() => {
    const navbar = document.querySelector('nav, header')
    if (!navbar) return

    const setHeight = () => {
      document.documentElement.style.setProperty(
        '--navbar-height',
        `${navbar.offsetHeight}px`
      )
    }

    setHeight()
    const observer = new ResizeObserver(setHeight)
    observer.observe(navbar)
    window.addEventListener('resize', setHeight)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', setHeight)
    }
  }, [])

  const handleSelect = (key) => {
    setOpen(false) // close the floating bar on phones after choosing
    if (onSelect) onSelect(key)
  }

  return (
    <>
      {/* Mobile only: arrow just below the navbar */}
      <button
        type="button"
        className={`sidebar-toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="category-sidebar"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      {/* Tap outside to close on mobile */}
      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}

      <aside
        id="category-sidebar"
        className={`sidebar ${open ? 'is-open' : ''}`}
        aria-label="Category navigation"
      >
        <ul>
          {items.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                className={`sidebar-item ${active === item.key ? 'is-active' : ''}`}
                onClick={() => handleSelect(item.key)}
                aria-label={item.label}
                aria-current={active === item.key ? 'page' : undefined}
              >
                {item.icon}
                <span className="sidebar-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  )
}

export default Sidebar
