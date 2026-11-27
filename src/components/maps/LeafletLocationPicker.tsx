'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { Button } from '@/components/ui/button';
import { Locate, MapPin } from 'lucide-react';

interface LocationPickerProps {
  initialLat?: number | null;
  initialLng?: number | null;
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
}

export default function LeafletLocationPicker({
  initialLat = 28.6139,
  initialLng = 77.209,
  onLocationSelect,
}: LocationPickerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const onSelectRef = useRef(onLocationSelect);
  onSelectRef.current = onLocationSelect;

  const startLat = initialLat ?? 28.6139;
  const startLng = initialLng ?? 77.209;

  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: startLat,
    lng: startLng,
  });
  const [isLocating, setIsLocating] = useState(false);
  const [addressLoading, setAddressLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleReverseGeocode = useCallback(async (lat: number, lng: number) => {
    setAddressLoading(true);
    let resolvedAddress: string | undefined;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
          lat
        )}&lon=${encodeURIComponent(lng)}`
      );
      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.display_name) {
          resolvedAddress = data.display_name;
        }
      }
    } catch {
      // Fallback to coordinates only
    } finally {
      setAddressLoading(false);
      onSelectRef.current(lat, lng, resolvedAddress);
    }
  }, []);

  // Initialize Leaflet safely under React 18 StrictMode
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let cancelled = false;

    async function initMap() {
      const L = (await import('leaflet')).default;
      const container = mapContainerRef.current;
      if (cancelled || !container || mapInstanceRef.current) return;

      if ((container as any)._leaflet_id) {
        delete (container as any)._leaflet_id;
      }

      const map = L.map(container).setView([startLat, startLng], 14);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: 'jansetu-map-pin',
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#1b3753;border:3px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:grab;"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      const marker = L.marker([startLat, startLng], { draggable: true, icon: pinIcon }).addTo(map);
      markerRef.current = marker;

      marker.on('dragend', (e: any) => {
        const position = e.target.getLatLng();
        setCoords({ lat: position.lat, lng: position.lng });
        setGeoError(null);
        handleReverseGeocode(position.lat, position.lng);
      });

      map.on('click', (e: any) => {
        marker.setLatLng(e.latlng);
        setCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
        setGeoError(null);
        handleReverseGeocode(e.latlng.lat, e.latlng.lng);
      });
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, [handleReverseGeocode, startLat, startLng]);

  const handleGetCurrentLocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser. Click the map to set the pin manually.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });

        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([lat, lng], 16);
        }
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        }

        handleReverseGeocode(lat, lng);
      },
      () => {
        setIsLocating(false);
        setGeoError('Could not access GPS location. Click directly on the map to place the pin.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-ink-secondary font-medium">
          <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Click on the map or drag the pin to mark the incident location</span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleGetCurrentLocation}
          isLoading={isLocating}
        >
          <Locate className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Use GPS</span>
        </Button>
      </div>

      {geoError && (
        <p role="alert" className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          {geoError}
        </p>
      )}

      {/* Map Canvas */}
      <div
        ref={mapContainerRef}
        className="h-64 w-full rounded-xl border border-black/15 z-0 overflow-hidden bg-neutral-100"
      />

      <div className="flex items-center justify-between text-xs text-ink-muted font-mono tabular-nums bg-neutral-50 px-3 py-2 rounded-lg border border-black/[0.08]">
        <span>
          Pin: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
        </span>
        {addressLoading && <span className="text-gov-800">Looking up street address…</span>}
      </div>
    </div>
  );
}
