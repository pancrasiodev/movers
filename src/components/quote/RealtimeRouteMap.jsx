'use client'
import React, { useEffect, useRef, useState } from 'react'
import { Navigation, Truck, RefreshCw } from 'lucide-react'

// Known Kenyan Locations Coordinates [Latitude, Longitude]
const KENYA_LOCATIONS = {
  westlands: [-1.2673, 36.8111],
  kilimani: [-1.2917, 36.7869],
  kileleshwa: [-1.2804, 36.7876],
  karen: [-1.3232, 36.7093],
  lavington: [-1.2789, 36.7686],
  runda: [-1.2178, 36.8196],
  ruiru: [-1.1444, 36.9583],
  buruburu: [-1.2858, 36.8778],
  'south c': [-1.3181, 36.8336],
  'south b': [-1.3102, 36.8427],
  syokimau: [-1.3653, 36.9389],
  kitisuru: [-1.2422, 36.7844],
  'kiambu road': [-1.2186, 36.8447],
  kiambu: [-1.1714, 36.8356],
  thika: [-1.0333, 37.0694],
  'thika greens': [-1.0125, 37.0850],
  parklands: [-1.2612, 36.8228],
  embakasi: [-1.3142, 36.9015],
  kasarani: [-1.2239, 36.9006],
  roysambu: [-1.2172, 36.8872],
  langata: [-1.3533, 36.7583],
  muthaiga: [-1.2583, 36.8375],
  gigiri: [-1.2333, 36.8042],
  'nyayo estate': [-1.3167, 36.9056],
  donholm: [-1.2964, 36.885],
  umoja: [-1.2819, 36.8925],
  pangani: [-1.2694, 36.8417],
  eastleigh: [-1.275, 36.85],
  madaraka: [-1.3056, 36.8167],
  'nairobi west': [-1.3083, 36.8222],
  'upper hill': [-1.2972, 36.8167],
  cbd: [-1.2864, 36.8172],
  nairobi: [-1.2864, 36.8172],
  rongai: [-1.3967, 36.7583],
  ngong: [-1.3617, 36.6567],
  'ngong road': [-1.3, 36.7667],
  mombasa: [-4.0435, 39.6682],
  nyali: [-4.03, 39.705],
  diani: [-4.2794, 39.5939],
  kisumu: [-0.0917, 34.768],
  nakuru: [-0.3031, 36.08],
  eldoret: [0.5143, 35.2698],
  naivasha: [-0.7172, 36.431],
  nanyuki: [0.0167, 37.0722],
  machakos: [-1.5167, 37.2667],
  kericho: [-0.3689, 35.2864],
  kitale: [1.0167, 35.0],
  kakamega: [0.2827, 34.7519],
  meru: [0.05, 37.65],
  nyeri: [-0.4167, 36.95],
}

// Helper to look up coordinates from string
function resolveCoordinates(text, fallback) {
  if (!text) return fallback
  const clean = text.toLowerCase().trim()
  for (const [key, coords] of Object.entries(KENYA_LOCATIONS)) {
    if (clean.includes(key)) {
      return coords
    }
  }
  return fallback
}

export default function RealtimeRouteMap({
  pickupLocation = 'Westlands, Nairobi',
  destLocation = 'Karen, Nairobi',
}) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const routeLayerRef = useRef(null)
  const markersGroupRef = useRef(null)

  const [routeInfo, setRouteInfo] = useState({
    distance: '~18.4 km',
    duration: '32 mins',
    routeType: 'Nairobi Metro Highway',
  })
  const [loading, setLoading] = useState(false)

  // Initialize Map
  useEffect(() => {
    let isMounted = true

    async function initMap() {
      if (typeof window === 'undefined') return
      const L = (await import('leaflet')).default

      if (!mapContainerRef.current) return

      // Prevent re-initialization if already exists
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
      }

      // Initialize map centered at Nairobi
      const map = L.map(mapContainerRef.current, {
        center: [-1.2864, 36.8172],
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: false,
      })

      // Clean, open-source OpenStreetMap tiles (100% free, zero watermarks, crystal clear Kenyan roads)
      L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
          maxZoom: 19,
          subdomains: ['a', 'b', 'c'],
        }
      ).addTo(map)

      mapInstanceRef.current = map
      routeLayerRef.current = L.layerGroup().addTo(map)
      markersGroupRef.current = L.layerGroup().addTo(map)

      updateRoute(L, map)
    }

    initMap()

    return () => {
      isMounted = false
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove()
        } catch (e) {}
        mapInstanceRef.current = null
      }
    }
  }, [])

  // Update Route and Pins when locations change
  useEffect(() => {
    if (!mapInstanceRef.current) return
    import('leaflet').then((module) => {
      const L = module.default
      if (mapInstanceRef.current) {
        updateRoute(L, mapInstanceRef.current)
      }
    })
  }, [pickupLocation, destLocation])

  const updateRoute = async (L, map) => {
    if (
      !map ||
      typeof map.getContainer !== 'function' ||
      !map.getContainer() ||
      !map._mapPane ||
      !markersGroupRef.current ||
      !routeLayerRef.current
    ) {
      return
    }

    setLoading(true)

    // Resolve Origin & Destination Coordinates
    const defaultOrigin = [-1.2673, 36.8111] // Westlands
    const defaultDest = [-1.3232, 36.7093] // Karen

    const originCoords = resolveCoordinates(pickupLocation, defaultOrigin)
    const destCoords = resolveCoordinates(destLocation, defaultDest)

    markersGroupRef.current.clearLayers()
    routeLayerRef.current.clearLayers()

    // Custom HTML Marker Pin A (Pickup)
    const pinAIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div class="leaflet-pin-wrapper">
          <div class="pin-badge pin-a">A</div>
          <div class="pin-label-pill">
            <span class="kind">Pickup</span>
            <span class="name">${pickupLocation || 'Pickup'}</span>
          </div>
        </div>
      `,
      iconSize: [120, 42],
      iconAnchor: [15, 38],
    })

    // Custom HTML Marker Pin B (Delivery)
    const pinBIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div class="leaflet-pin-wrapper">
          <div class="pin-badge pin-b">B</div>
          <div class="pin-label-pill">
            <span class="kind">Delivery</span>
            <span class="name">${destLocation || 'Delivery'}</span>
          </div>
        </div>
      `,
      iconSize: [120, 42],
      iconAnchor: [15, 38],
    })

    const markerA = L.marker(originCoords, { icon: pinAIcon })
    const markerB = L.marker(destCoords, { icon: pinBIcon })

    markersGroupRef.current.addLayer(markerA)
    markersGroupRef.current.addLayer(markerB)

    // Try fetching real-time road routing from OSRM
    let routeFound = false
    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originCoords[1]},${originCoords[0]};${destCoords[1]},${destCoords[0]}?overview=full&geometries=geojson`
      const res = await fetch(osrmUrl, { signal: AbortSignal.timeout(4000) })

      if (res.ok) {
        const data = await res.json()
        if (data && data.routes && data.routes.length > 0) {
          const route = data.routes[0]
          const coords = route.geometry.coordinates.map((c) => [c[1], c[0]])

          // Draw real road polyline
          const polyline = L.polyline(coords, {
            color: '#0180D4',
            weight: 5,
            opacity: 0.9,
            dashArray: '8, 6',
            lineJoin: 'round',
          })
          routeLayerRef.current.addLayer(polyline)

          // Add mid-route moving truck marker
          const midIndex = Math.floor(coords.length / 2)
          const midPoint = coords[midIndex] || originCoords

          const truckIcon = L.divIcon({
            className: 'custom-truck-marker',
            html: `
              <div class="truck-marker-circle">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
                  <path d="M15 18H9"></path>
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>
                  <circle cx="17" cy="18" r="2"></circle>
                  <circle cx="7" cy="18" r="2"></circle>
                </svg>
              </div>
            `,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          })
          const truckMarker = L.marker(midPoint, { icon: truckIcon })
          routeLayerRef.current.addLayer(truckMarker)

          // Calculate real metrics
          const distKm = (route.distance / 1000).toFixed(1)
          const mins = Math.round(route.duration / 60)
          const timeStr =
            mins >= 60
              ? `${Math.floor(mins / 60)}h ${mins % 60}m`
              : `${mins} mins`

          setRouteInfo({
            distance: `${distKm} km`,
            duration: `Approx. ${timeStr} direct drive`,
            routeType:
              distKm > 80
                ? 'Kenya Highway Corridor'
                : 'Nairobi Metro Fast Route',
          })

          routeFound = true
        }
      }
    } catch (err) {
      console.warn('OSRM routing fallback used:', err)
    }

    // Fallback curved direct line if routing API is unreachable
    if (!routeFound) {
      const directLine = L.polyline([originCoords, destCoords], {
        color: '#0180D4',
        weight: 4,
        dashArray: '6, 6',
        opacity: 0.8,
      })
      routeLayerRef.current.addLayer(directLine)

      // Estimate distance using Haversine
      const R = 6371
      const dLat = ((destCoords[0] - originCoords[0]) * Math.PI) / 180
      const dLon = ((destCoords[1] - originCoords[1]) * Math.PI) / 180
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((originCoords[0] * Math.PI) / 180) *
          Math.cos((destCoords[0] * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
      const estimatedDist = (R * c * 1.25).toFixed(1)

      setRouteInfo({
        distance: `~${estimatedDist} km`,
        duration: `Approx. ${Math.round(estimatedDist * 1.8)} mins`,
        routeType: 'Direct Monitored Route',
      })
    }

    // Fit map bounds safely with check for container and map pane
    try {
      if (
        map &&
        typeof map.getContainer === 'function' &&
        map.getContainer() &&
        map._mapPane
      ) {
        map.invalidateSize(false)
        const bounds = L.latLngBounds([originCoords, destCoords])
        if (bounds.isValid()) {
          map.fitBounds(bounds, {
            padding: [45, 45],
            maxZoom: 14,
            animate: false,
          })
        }
      }
    } catch (err) {
      console.warn('Leaflet fitBounds error handled safely:', err)
    }

    setLoading(false)
  }

  return (
    <div className="realtime-map-wrapper">
      {/* ── Top Floating Route Status Bar ── */}
      <div className="realtime-status-banner">
        <div className="status-left-group">
          <span className="live-gps-dot" />
          <Navigation size={13} color="#0180D4" />
          <span className="route-type-label">{routeInfo.routeType}:</span>
          <strong className="route-place">{pickupLocation || 'Pickup'}</strong>
          <span className="route-arrow">→</span>
          <strong className="route-place">{destLocation || 'Delivery'}</strong>
        </div>

        <div className="status-right-group">
          {loading && <RefreshCw size={12} className="spin-icon" />}
          <span className="route-dist-badge">{routeInfo.distance}</span>
          <span className="route-dot-sep">·</span>
          <span className="route-time-badge">{routeInfo.duration}</span>
        </div>
      </div>

      {/* ── Real-Time Interactive Leaflet Map Canvas ── */}
      <div ref={mapContainerRef} className="realtime-leaflet-canvas" />

      {/* ── Leaflet Scoped CSS ── */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />

      <style jsx global>{`
        /* ── Custom HTML Marker Styles ── */
        .custom-leaflet-marker {
          background: transparent !important;
          border: none !important;
        }

        .leaflet-pin-wrapper {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.22));
        }

        .pin-badge {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          color: #ffffff;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #ffffff;
          flex-shrink: 0;
        }

        .pin-a {
          background: #0180d4;
        }

        .pin-b {
          background: #10b981;
        }

        .pin-label-pill {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 3px 8px;
          display: flex;
          flex-direction: column;
          line-height: 1.15;
          max-width: 130px;
        }

        .pin-label-pill .kind {
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #64748b;
        }

        .pin-label-pill .name {
          font-size: 11.5px;
          font-weight: 700;
          color: #0d1117;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .custom-truck-marker {
          background: transparent !important;
          border: none !important;
        }

        .truck-marker-circle {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #0180d4;
          border: 2px solid #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(1, 128, 212, 0.4);
          animation: truckMarkerPulse 2.5s infinite;
        }

        @keyframes truckMarkerPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(1, 128, 212, 0.6);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(1, 128, 212, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(1, 128, 212, 0);
          }
        }
      `}</style>

      <style jsx>{`
        .realtime-map-wrapper {
          position: relative;
          width: 100%;
          border-radius: 18px;
          overflow: hidden;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.06);
          margin-bottom: 24px;
          background: #f8fafc;
        }

        .realtime-status-banner {
          position: absolute;
          top: 12px;
          left: 12px;
          right: 12px;
          z-index: 500;
          background: rgba(13, 17, 23, 0.88);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 9999px;
          padding: 8px 16px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        }

        .status-left-group {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .live-gps-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.35);
          animation: gpsBlink 1.8s infinite;
        }

        @keyframes gpsBlink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
        }

        .route-type-label {
          color: #94a3b8;
          font-size: 12px;
          font-weight: 500;
        }

        .route-place {
          font-weight: 700;
          color: #ffffff;
        }

        .route-arrow {
          color: #38bdf8;
          font-weight: 800;
        }

        .status-right-group {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          color: #38bdf8;
          flex-shrink: 0;
        }

        .route-dot-sep {
          color: rgba(255, 255, 255, 0.3);
        }

        .spin-icon {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .realtime-leaflet-canvas {
          width: 100%;
          height: 290px;
          z-index: 10;
        }

        @media (max-width: 768px) {
          .realtime-leaflet-canvas {
            height: 230px;
          }
          .realtime-status-banner {
            flex-direction: column;
            align-items: flex-start;
            border-radius: 14px;
            gap: 4px;
            padding: 10px 14px;
          }
        }
      `}</style>
    </div>
  )
}
