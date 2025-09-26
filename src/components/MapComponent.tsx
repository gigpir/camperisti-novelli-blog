'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import Link from 'next/link';
import Image from 'next/image';
import L from 'leaflet';
import { Article } from '@/types';
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  articles: Article[];
}

// Fix per le icone di Leaflet in Next.js
const createCustomIcon = () => {
  return L.divIcon({
    html: `
      <div style="
        background-color: #059669;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
    className: 'custom-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
  });
};

const MapComponent = ({ articles }: MapComponentProps) => {
  const mapRef = useRef<L.Map>(null);

  useEffect(() => {
    // Fix per le icone di default di Leaflet
    delete (L.Icon.Default.prototype as L.Icon.Default & { _getIconUrl?: unknown })._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, []);

  const customIcon = createCustomIcon();

  return (
    <div className="h-full w-full">
      <MapContainer
        ref={mapRef}
        center={[45.4642, 9.19]} // Centro Italia
        zoom={6}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {articles.map((article) => (
          <Marker
            key={article.id}
            position={[article.location.lat, article.location.lng]}
            icon={customIcon}
          >
            <Popup
              closeButton={true}
              className="custom-popup"
              maxWidth={300}
            >
              <div className="p-2">
                <div className="relative h-32 w-full mb-3 rounded-lg overflow-hidden">
                  <Image
                    src={`/images/articles/${article.images[0]}`}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      article.type === 'viaggio' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {article.type === 'viaggio' ? 'Viaggio' : 'Guida'}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="font-medium text-emerald-600">{article.category}</span>
                  <span>di {article.author}</span>
                </div>
                
                <Link 
                  href={`/${article.type === 'viaggio' ? 'articoli' : 'guide'}/${article.slug}`}
                  className="inline-flex items-center w-full justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors duration-200"
                >
                  Leggi l&apos;articolo
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
