import React, { useCallback, useEffect, useRef, useState } from 'react'
import './VideoPlayer.css'
import {
  PlayIcon,
  PauseIcon,
  VolumeIcon,
  MuteIcon,
  Back10Icon,
  Forward10Icon,
  FullscreenIcon,
  ExitFullscreenIcon,
  PipIcon,
  CloseIcon,
} from './icons'

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2]

const formatTime = (s) => {
  if (!Number.isFinite(s) || s < 0) return '0:00'
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = Math.floor(s % 60)
  const ss = String(sec).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`
}

const VideoPlayer = ({ video, playlist = [], onClose, onSelect }) => {
  const dialogRef = useRef(null)
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const hideTimer = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [speedOpen, setSpeedOpen] = useState(false)
  const [isFs, setIsFs] = useState(false)
  const [uiVisible, setUiVisible] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const pipSupported =
    typeof document !== 'undefined' && !!document.pictureInPictureEnabled

  // ---------- actions (read from the element, so they never go stale) ----------
  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }, [])

  const seekBy = useCallback((delta) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.min(Math.max(0, v.currentTime + delta), v.duration || 0)
  }, [])

  const changeVolumeBy = useCallback((delta) => {
    const v = videoRef.current
    if (!v) return
    const next = Math.min(1, Math.max(0, +(v.volume + delta).toFixed(2)))
    v.volume = next
    v.muted = next === 0
  }, [])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted && v.volume === 0) v.volume = 0.5
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
    else frameRef.current?.requestFullscreen?.()
  }, [])

  const togglePip = async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture()
      else await videoRef.current.requestPictureInPicture()
    } catch (e) {
      /* not available for this video */
    }
  }

  const changeSpeed = (s) => {
    const v = videoRef.current
    v.defaultPlaybackRate = s
    v.playbackRate = s
    setSpeed(s)
    setSpeedOpen(false)
  }

  // ---------- auto-hiding controls ----------
  const wake = useCallback(() => {
    setUiVisible(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setUiVisible(false)
        setSpeedOpen(false)
      }
    }, 2500)
  }, [])

  useEffect(() => {
    if (isPlaying) wake()
    else {
      clearTimeout(hideTimer.current)
      setUiVisible(true)
    }
  }, [isPlaying, wake])

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  // ---------- reset when another video is picked ----------
  useEffect(() => {
    setCurrent(0)
    setDuration(0)
    setBuffered(0)
    setLoading(true)
    setError(false)
    setIsPlaying(false)
  }, [video.id])

  // ---------- dialog behaviour: scroll lock, focus, fullscreen state ----------
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    const onFs = () => setIsFs(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('fullscreenchange', onFs)
    }
  }, [])

  // ---------- keyboard shortcuts (same keys as YouTube) ----------
  useEffect(() => {
    const onKey = (e) => {
      const isRange = e.target.tagName === 'INPUT' && e.target.type === 'range'
      const isButton = !!e.target.closest?.('button')

      if (e.key === 'Escape') {
        if (!document.fullscreenElement) onClose()
        return
      }
      if (e.key === ' ' && isButton) return // let the focused button handle it
      if (isRange && e.key.startsWith('Arrow')) return // native slider keys

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowLeft':
          e.preventDefault()
          seekBy(-5)
          break
        case 'ArrowRight':
          e.preventDefault()
          seekBy(5)
          break
        case 'j':
          seekBy(-10)
          break
        case 'l':
          seekBy(10)
          break
        case 'ArrowUp':
          e.preventDefault()
          changeVolumeBy(0.1)
          break
        case 'ArrowDown':
          e.preventDefault()
          changeVolumeBy(-0.1)
          break
        case 'm':
          toggleMute()
          break
        case 'f':
          toggleFullscreen()
          break
        default:
          if (/^[0-9]$/.test(e.key) && videoRef.current?.duration) {
            videoRef.current.currentTime = videoRef.current.duration * (Number(e.key) / 10)
          }
      }
      wake()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, togglePlay, seekBy, changeVolumeBy, toggleMute, toggleFullscreen, wake])

  // ---------- video element events ----------
  const updateBuffered = (v) => {
    const b = v.buffered
    for (let i = 0; i < b.length; i++) {
      if (v.currentTime >= b.start(i) && v.currentTime <= b.end(i)) {
        setBuffered(b.end(i))
        return
      }
    }
  }

  const pct = duration ? (current / duration) * 100 : 0
  const bufPct = duration ? (buffered / duration) * 100 : 0
  const shownVolume = muted ? 0 : volume
  const others = playlist.filter((l) => l.id !== video.id)

  return (
    <div
      className="vp-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="vp-modal"
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="vp-main">
          <div
            ref={frameRef}
            className={`vp-frame ${uiVisible || !isPlaying ? 'ui-on' : 'ui-off'} ${isFs ? 'is-fs' : ''}`}
            onMouseMove={wake}
            onPointerDown={wake}
          >
            <video
              ref={videoRef}
              className="vp-video"
              src={video.src}
              poster={video.poster}
              autoPlay
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onDoubleClick={toggleFullscreen}
              onLoadedMetadata={(e) => setDuration(e.target.duration)}
              onDurationChange={(e) => setDuration(e.target.duration)}
              onTimeUpdate={(e) => {
                setCurrent(e.target.currentTime)
                updateBuffered(e.target)
              }}
              onProgress={(e) => updateBuffered(e.target)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onWaiting={() => setLoading(true)}
              onCanPlay={() => setLoading(false)}
              onPlaying={() => {
                setLoading(false)
                setError(false)
              }}
              onVolumeChange={(e) => {
                setVolume(e.target.volume)
                setMuted(e.target.muted)
              }}
              onError={() => {
                setError(true)
                setLoading(false)
              }}
            />

            {loading && !error && <div className="vp-spinner" role="status" aria-label="Loading video" />}

            {error && (
              <div className="vp-error" role="alert">
                <p>This video couldn’t be loaded.</p>
                <p>Check your connection, or pick another lecture.</p>
              </div>
            )}

            {!isPlaying && !loading && !error && (
              <button className="vp-bigplay" onClick={togglePlay} aria-label="Play">
                <PlayIcon size={36} />
              </button>
            )}

            <div className="vp-top">
              <span className="vp-title">{video.title}</span>
              <button className="vp-btn" onClick={onClose} aria-label="Close player">
                <CloseIcon size={22} />
              </button>
            </div>

            <div className="vp-controls">
              <input
                type="range"
                className="vp-range"
                min="0"
                max={duration || 0}
                step="any"
                value={current}
                style={{ '--played': `${pct}%`, '--buffered': `${bufPct}%` }}
                aria-label="Seek"
                aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
                onChange={(e) => {
                  const t = Number(e.target.value)
                  videoRef.current.currentTime = t
                  setCurrent(t)
                }}
                onPointerUp={(e) => e.currentTarget.blur()}
              />

              <div className="vp-row">
                <div className="vp-group">
                  <button className="vp-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
                    {isPlaying ? <PauseIcon size={24} /> : <PlayIcon size={24} />}
                  </button>
                  <button className="vp-btn" onClick={() => seekBy(-10)} aria-label="Back 10 seconds">
                    <Back10Icon size={24} />
                  </button>
                  <button className="vp-btn" onClick={() => seekBy(10)} aria-label="Forward 10 seconds">
                    <Forward10Icon size={24} />
                  </button>

                  <div className="vp-volume">
                    <button className="vp-btn" onClick={toggleMute} aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}>
                      {muted || volume === 0 ? <MuteIcon size={24} /> : <VolumeIcon size={24} />}
                    </button>
                    <input
                      type="range"
                      className="vp-range vol"
                      min="0"
                      max="1"
                      step="0.05"
                      value={shownVolume}
                      style={{ '--played': `${shownVolume * 100}%` }}
                      aria-label="Volume"
                      onChange={(e) => {
                        const val = Number(e.target.value)
                        videoRef.current.volume = val
                        videoRef.current.muted = val === 0
                      }}
                      onPointerUp={(e) => e.currentTarget.blur()}
                    />
                  </div>

                  <span className="vp-time">
                    {formatTime(current)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="vp-group">
                  <div className="vp-speed">
                    <button
                      className="vp-btn vp-speed-btn"
                      onClick={() => setSpeedOpen((o) => !o)}
                      aria-haspopup="menu"
                      aria-expanded={speedOpen}
                      aria-label={`Playback speed ${speed}x`}
                    >
                      {speed}x
                    </button>
                    {speedOpen && (
                      <ul className="vp-menu" role="menu">
                        {SPEEDS.map((s) => (
                          <li key={s} role="none">
                            <button
                              role="menuitemradio"
                              aria-checked={s === speed}
                              className={`vp-menu-item ${s === speed ? 'is-on' : ''}`}
                              onClick={() => changeSpeed(s)}
                            >
                              {s === 1 ? 'Normal' : `${s}x`}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {pipSupported && (
                    <button className="vp-btn" onClick={togglePip} aria-label="Picture in picture">
                      <PipIcon size={22} />
                    </button>
                  )}

                  <button className="vp-btn" onClick={toggleFullscreen} aria-label={isFs ? 'Exit full screen' : 'Full screen'}>
                    {isFs ? <ExitFullscreenIcon size={22} /> : <FullscreenIcon size={22} />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="vp-info">
            <h2>{video.title}</h2>
            <p className="vp-tags">
              <span className="vp-badge">{video.subject}</span>
              <span className="vp-lecture-no">Lecture {video.number}</span>
            </p>
            <p>{video.description}</p>
          </div>
        </div>

        {others.length > 0 && (
          <aside className="vp-next" aria-label="Up next">
            <h3>Up next</h3>
            <ul>
              {others.map((l) => (
                <li key={l.id}>
                  <button className="vp-next-item" onClick={() => onSelect(l)}>
                    <img
                      className="vp-next-thumb"
                      src={l.poster}
                      alt=""
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                    />
                    <span className="vp-next-text">
                      <span className="vp-next-title">{l.title}</span>
                      <span className="vp-next-sub">{l.subject}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  )
}

export default VideoPlayer
