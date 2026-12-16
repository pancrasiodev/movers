'use client'
import React, { useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return null
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = urlOrId.match(regExp)
  return match && match[2].length === 11 ? match[2] : (urlOrId.length === 11 ? urlOrId : null)
}

export default function PortStatsSection({ videoSrc = 'https://youtu.be/4bS-7cGUtG4' }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const youtubeId = extractYouTubeId(videoSrc)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="port-video-section" id="video-showcase">
      <div className="port-video-container">
        <div className="video-player-card">
          {youtubeId ? (
            /* Clean Cinematic YouTube Video (Controls Hidden) */
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&disablekb=1&fs=0&rel=0&modestbranding=1&playsinline=1`}
              title="Port Operations & Ocean Freight Showcase"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              className="port-iframe-element"
            />
          ) : videoSrc ? (

            /* HTML5 Video Player */
            <>
              <video
                ref={videoRef}
                src={videoSrc}
                poster="/images/port-cranes-ship.webp"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="port-media-element"
              />
              <div className="video-controls-overlay">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="video-ctrl-btn"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="video-ctrl-btn"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </>
          ) : (
            /* Cinematic Video / Media Placeholder with Poster */
            <img
              src="/images/port-cranes-ship.webp"
              alt="Port operations with container vessel and gantry cranes"
              className="port-media-element"
            />
          )}
        </div>
      </div>

      <style jsx>{`
        .port-video-section {
          width: 100%;
          background: #FFFFFF;
          padding: 56px 0 88px;
        }

        .port-video-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
        }

        .video-player-card {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 24px;
          overflow: hidden;
          background: #0B1323;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.14);
          border: 1px solid rgba(0, 0, 0, 0.06);
        }

        .port-iframe-element {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          pointer-events: none;
          transform: scale(1.03);
          transform-origin: center;
        }

        .port-media-element {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .video-controls-overlay {
          position: absolute;
          bottom: 24px;
          right: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 10;
        }

        .video-ctrl-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(13, 22, 38, 0.75);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .video-ctrl-btn:hover {
          background: #0180D4;
          border-color: #0180D4;
          transform: scale(1.08);
        }

        @media (max-width: 991px) {
          .port-video-section {
            padding: 32px 0 56px;
          }
          .video-player-card {
            border-radius: 18px;
          }
        }
      `}</style>
    </section>
  )
}

