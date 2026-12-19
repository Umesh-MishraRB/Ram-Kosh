import React, { useEffect, useRef, useState } from 'react'

import G from "../assets/ganesh.png"
import S from "../assets/shiv-sambhu.png"
import R from "../assets/ramdarbar.png"
import K from "../assets/MaaKaali.png"
import H from "../assets/Hanumanji.png"
import left from "../assets/left.png"
import right from "../assets/right.png"

/* ---------- Curtain palette (maroon velvet + zari gold) ---------- */
const MAROON_DARK = '#3d0710'
const MAROON = '#6b0f1f'
const MAROON_LIGHT = '#8f1b2e'
const GOLD = '#d4a43a'
const GOLD_LIGHT = '#f3d77a'
const GOLD_DARK = '#8a6416'

/* ---------- Curtain timing (ms) ---------- */
const CLOSE_MS = 800 // curtains sweep shut
const HOLD_MS = 150 // pause while the image is swapped behind them
const OPEN_MS = 1400 // curtains draw open to reveal the new image

/* Velvet folds: repeating vertical pleats + a soft top-to-bottom shade */
const velvetStyle = {
  backgroundColor: MAROON,
  backgroundImage: `
    linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.3) 100%),
    repeating-linear-gradient(
      90deg,
      ${MAROON_DARK} 0px,
      ${MAROON} 10px,
      ${MAROON_LIGHT} 22px,
      ${MAROON} 34px,
      ${MAROON_DARK} 46px
    )
  `,
}

/* Gold zari border running along the inner (meeting) edge */
const goldEdge = {
  width: '10px',
  background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD}, ${GOLD_DARK})`,
  boxShadow: '0 0 8px rgba(0,0,0,0.5)',
}

/* Hanging gold fringe along the bottom hem */
const fringeStyle = {
  height: '16px',
  backgroundImage: `repeating-linear-gradient(90deg, ${GOLD_LIGHT} 0px, ${GOLD} 2px, ${GOLD_DARK} 3px, transparent 3px, transparent 6px)`,
  borderTop: `3px solid ${GOLD}`,
}

const Curtain = ({ side, open }) => {
  const isLeft = side === 'left'
  // When open, the curtain bunches up at its side
  const openX = isLeft ? '-82%' : '82%'

  return (
    <div
      aria-hidden="true"
      className="absolute top-0 h-full pointer-events-none"
      style={{
        [isLeft ? 'left' : 'right']: 0,
        width: '50%',
        zIndex: 20,
        transform: `translateX(${open ? openX : '0%'}) scaleX(${open ? 1.05 : 1})`,
        transformOrigin: isLeft ? 'left center' : 'right center',
        transition: `transform ${open ? OPEN_MS : CLOSE_MS}ms cubic-bezier(0.65, 0, 0.25, 1)`,
        willChange: 'transform',
      }}
    >
      <div className="relative h-full w-full overflow-hidden" style={velvetStyle}>
        {/* Gold edge where the two curtains meet */}
        <div
          className="absolute top-0 h-full"
          style={{ ...goldEdge, [isLeft ? 'right' : 'left']: 0 }}
        />
        {/* Fringe */}
        <div className="absolute bottom-0 left-0 w-full" style={fringeStyle} />
      </div>
    </div>
  )
}

const Slider = () => {

  const imgList = [G, R, S, R, K, H]
  const [currentindex, setcurrentindex] = useState(0)
  const [curtainsOpen, setCurtainsOpen] = useState(false) // starts closed, opens on mount
  const busyRef = useRef(false)
  const timersRef = useRef([])

  const later = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms))
  }

  // Close curtains -> change image behind them -> open curtains
  const changeSlide = (getNextIndex) => {
    if (busyRef.current) return
    busyRef.current = true

    setCurtainsOpen(false)
    later(() => setcurrentindex(getNextIndex), CLOSE_MS)
    later(() => setCurtainsOpen(true), CLOSE_MS + HOLD_MS)
    later(() => { busyRef.current = false }, CLOSE_MS + HOLD_MS + OPEN_MS)
  }

  const next = () => {
    changeSlide((i) => (i + 1) % imgList.length)
  }

  const prev = () => {
    changeSlide((i) => (i - 1 + imgList.length) % imgList.length)
  }

  // Opening reveal on first load + cleanup of pending timers
  useEffect(() => {
    later(() => setCurtainsOpen(true), 400)
    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [])

  useEffect(()=>{
     const interval = setInterval(()=>{
       next()
     },7000)

     return ()=> clearInterval(interval)
  },[currentindex])

  return (
    <div>
      <div className="img-container lg:h-[89vh] w-full overflow-hidden relative isolate">
        <img src={imgList[currentindex]} alt="" className='w-full h-full object-top object-cover scale-110' />

        {/* Curtains */}
        <Curtain side="left" open={curtainsOpen} />
        <Curtain side="right" open={curtainsOpen} />

        <div className="absolute z-30 left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 sm:w-16 lg:w-[90px] cursor-pointer " onClick={prev}>
          <img src={left} alt="prev" />
        </div>

        {/* Right arrow */}
        <div className="absolute z-30 right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 sm:w-16 lg:w-[90px] cursor-pointer" onClick={next}>
          <img src={right} alt="next" />
        </div>

  
      </div>



      <div className='h-67'>

      </div>

    </div>
  )
}

export default Slider