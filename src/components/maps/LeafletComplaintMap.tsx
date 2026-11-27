'use client';

import React, { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

interface ComplaintMapProps {
  latitude: number;
  longitude: number;
  title?: string;
  address?: string;
}

export default function LeafletComplaintMap({
  latitude,
  longitude,
  title = 'Grievance location',
  address,
}: ComplaintMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let cancelled = false;

    async function initMap() {
      const L = (await import('leaflet')).default;
      const container = mapContainerRef.current;
      if (cancelled || !container || mapInstanceRef.current) return;

      // Guard against StrictMode double-init residue
      if ((container as any)._leaflet_id) {
        delete (container as any)._leaflet_id;
      }

      const map = L.map(container).setView([latitude, longitude], 15);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: 'jansetu-map-pin',
        html: `<div style="width:16px;height:16px;border-radius:9999px;background:#1b3753;border:3px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        popupAnchor: [0, -10],
      });

      const marker = L.marker([latitude, longitude], { icon: pinIcon }).addTo(map);

      // Build popup with DOM nodes + textContent to prevent Stored XSS
      const popupEl = document.createElement('div');
      popupEl.style.fontSize = '12px';
      popupEl.style.lineHeight = '1.4';

      const titleEl = document.createElement('strong');
      titleEl.textContent = title;
      popupEl.appendChild(titleEl);

      if (address) {
        const addrEl = document.createElement('div');
        addrEl.style.marginTop = '2px';
        addrEl.style.color = '#4a5363';
        addrEl.textContent = address;
        popupEl.appendChild(addrEl);
      }

      marker.bindPopup(popupEl).openPopup();
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, title, address]);

  return (
    <div className="space-y-1.5">
      <div
        ref={mapContainerRef}
        className="h-56 w-full rounded-xl border border-black/15 z-0 overflow-hidden bg-neutral-100"
      />
      <p className="text-xs text-ink-muted font-mono tabular-nums text-right">
        Coordinates: {latitude.toFixed(5)}, {longitude.toFixed(5)}
      </p>
    </div>
  );
}
