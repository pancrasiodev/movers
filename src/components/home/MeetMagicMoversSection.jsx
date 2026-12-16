'use client'
import React from 'react'

export default function MeetMagicMoversSection({
  videoSrc = 'https://youtu.be/4bS-7cGUtG4',
}) {
  const youtubeId = '4bS-7cGUtG4'

  return (
    <section className="rounded-showcase-video-section" id="meet-movers">
      <div className="rounded-showcase-video-container">
        <div className="rounded-video-card">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&disablekb=1&fs=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
            title="Magic Movers Operations Showcase Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            className="rounded-video-iframe"
          />
        </div>
      </div>

      <style jsx>{`
        .rounded-showcase-video-section {
          width: 100%;
          background: #EAF3FC;
          padding: 40px 24px 100px;
          box-sizing: border-box;
        }

        .rounded-showcase-video-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        .rounded-video-card {
          position: relative;
          width: 100%;
          height: 620px;
          border-radius: 26px;
          overflow: hidden;
          background: #072042 url('/images/hero-convoy-sunset-hd.webp') center/cover no-repeat;
          box-shadow: 0 10px 36px rgba(7, 32, 66, 0.12);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }

        .rounded-video-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 48px rgba(7, 32, 66, 0.18);
        }

        .rounded-video-iframe {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 135%;
          height: 135%;
          min-width: 100%;
          min-height: 100%;
          transform: translate(-50%, -50%);
          border: none;
          pointer-events: none;
          object-fit: cover;
        }

        @media (max-width: 1024px) {
          .rounded-showcase-video-section {
            padding: 24px 20px 80px;
          }

          .rounded-video-card {
            height: 460px;
            border-radius: 22px;
          }
        }

        @media (max-width: 640px) {
          .rounded-showcase-video-section {
            padding: 16px 16px 64px;
          }

          .rounded-video-card {
            height: 300px;
            border-radius: 18px;
          }
        }
      `}</style>
    </section>
  )
}
