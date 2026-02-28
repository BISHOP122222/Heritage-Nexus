import { MapContainer, TileLayer, Marker, Popup, useMap, Polygon } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, { LatLngExpression } from 'leaflet';
import { useEffect } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Operational Colors
const STATUS_COLORS = {
    EMPTY: '#10B981',    // Green
    HALF: '#F59E0B',     // Yellow/Amber
    FULL: '#3B82F6',     // Blue
    OVERFLOW: '#EF4444'  // Red
};

const createDotIcon = (color: string, pulse: boolean = false, isBold: boolean = false) => {
    const size = isBold ? '18px' : '14px';
    const iconMarkup = renderToStaticMarkup(
        <div style={{
            backgroundColor: color,
            borderRadius: '50%',
            width: size,
            height: size,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid white',
            boxShadow: '0 2px 5px rgba(0,0,0,0.4)',
            animation: pulse ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
        }} />
    );

    return L.divIcon({
        html: iconMarkup,
        className: pulse ? 'animate-pulse' : '',
        iconSize: [parseInt(size), parseInt(size)],
        iconAnchor: [parseInt(size) / 2, parseInt(size) / 2],
        popupAnchor: [0, -parseInt(size) / 2]
    });
};


interface MapLocation {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    type?: string;
    status?: string; // EMPTY, HALF, FULL, OVERFLOW
    priority?: string;
    capacity?: number;
    currentLevel?: number;
    zone?: {
        name: string;
        type?: string;
        color?: string;
    };
}

interface MapZone {
    id: string;
    name: string;
    coordinates: string; // JSON string of [lat, lng][]
    color?: string;
}

interface MapProps {
    locations: MapLocation[];
    zones?: MapZone[];
    center?: [number, number];
    zoom?: number;
}

function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom);
        (window as any).leafletMap = map;

        return () => {
            if ((window as any).leafletMap === map) {
                (window as any).leafletMap = null;
            }
        };
    }, [center, zoom, map]);
    return null;
}

export default function MapComponent({ locations, zones = [], center = [0.0039, 32.0135], zoom = 16 }: MapProps) {
    // Filter out locations without valid coordinates
    const validLocations = locations.filter(l =>
        l.latitude &&
        l.longitude &&
        !isNaN(l.latitude) &&
        !isNaN(l.longitude) &&
        l.latitude >= -90 &&
        l.latitude <= 90 &&
        l.longitude >= -180 &&
        l.longitude <= 180
    );

    // Process zones
    const validZones = zones.map(zone => {
        try {
            const parsedCoords = JSON.parse(zone.coordinates);
            if (Array.isArray(parsedCoords) && parsedCoords.length > 2) {
                // Basic validation that it looks like coords
                return { ...zone, parsedCoordinates: parsedCoords as LatLngExpression[] };
            }
            return null;
        } catch (e) {
            return null;
        }
    }).filter(z => z !== null) as (MapZone & { parsedCoordinates: LatLngExpression[] })[];


    // Helper to get display name for type
    const getTypeLabel = (type?: string) => {
        if (!type) return 'Location';
        return type.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
    };

    // Helper to get status color
    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'OPEN': return 'text-red-600';
            case 'IN_PROGRESS': return 'text-amber-600';
            case 'RESOLVED': return 'text-green-600';
            case 'CLOSED': return 'text-slate-600';
            default: return 'text-blue-600';
        }
    };

    return (
        <div className="h-full w-full rounded-2xl overflow-hidden border border-slate-100 shadow-inner bg-slate-50 relative">
            <MapContainer
                center={center}
                zoom={zoom}
                scrollWheelZoom={true}
                zoomControl={false} // Disable default, use our custom ones
                style={{ height: '100%', width: '100%' }}
                className="z-10"
                whenReady={() => {
                    // map is initialized, ChangeView will handle the ref
                }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    maxZoom={19}
                />
                <ChangeView center={center} zoom={zoom} />

                {validZones.map(zone => (
                    <Polygon
                        key={zone.id}
                        positions={zone.parsedCoordinates}
                        pathOptions={{
                            color: zone.color || '#10B981',
                            fillColor: zone.color || '#10B981',
                            fillOpacity: 0.1,
                            weight: 2
                        }}
                    >
                        <Popup>
                            <div className="p-2">
                                <p className="font-bold text-slate-800 text-sm">{zone.name}</p>
                            </div>
                        </Popup>
                    </Polygon>
                ))}

                {validLocations.map(loc => (
                    <Marker
                        key={loc.id}
                        position={[loc.latitude, loc.longitude]}
                        icon={(() => {
                            if (loc.type === 'COMPLAINT') {
                                // RED DOTS for missed collections (Complaints)
                                return createDotIcon('#EF4444', true);
                            }

                            // BLACK BOLD DOTS for collection points
                            return createDotIcon('#000000', false, true);
                        })()}
                    >
                        <Popup className="custom-popup">
                            <div className="p-3 min-w-[200px]">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">{loc.name}</p>
                                        <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                            {loc.zone?.name || 'Unknown Zone'}
                                        </span>
                                    </div>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold text-white uppercase ${loc.type === 'COMPLAINT' ? 'bg-red-500' : 'bg-slate-500'
                                        }`}>
                                        {loc.type === 'COMPLAINT' ? 'ISSUE' : 'BIN'}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {/* Type Badge */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-medium border border-slate-200">
                                            {getTypeLabel(loc.type)}
                                        </span>
                                    </div>

                                    {/* Status & Level */}
                                    {loc.status && loc.type !== 'COMPLAINT' && (
                                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className={`text-xs font-bold ${getStatusColor(loc.status)}`}>
                                                    {loc.status}
                                                </span>
                                                <span className="text-xs font-medium text-slate-500">
                                                    {loc.currentLevel}%
                                                </span>
                                            </div>
                                            {/* Capacity Bar */}
                                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${Math.min(loc.currentLevel || 0, 100)}%`,
                                                        backgroundColor: STATUS_COLORS[loc.status as keyof typeof STATUS_COLORS] || '#3B82F6'
                                                    }}
                                                />
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-1 text-right">
                                                Cap: {loc.capacity}kg
                                            </p>
                                        </div>
                                    )}

                                    {/* Complaint Details */}
                                    {loc.type === 'COMPLAINT' && (
                                        <div className="space-y-1">
                                            <p className="text-xs text-slate-700 font-medium">
                                                Priority: <span className={
                                                    loc.priority === 'CRITICAL' ? 'text-red-600 font-bold' :
                                                        loc.priority === 'HIGH' ? 'text-orange-500 font-bold' : 'text-yellow-600'
                                                }>{loc.priority}</span>
                                            </p>
                                            <p className={`text-xs font-medium ${getStatusColor(loc.status)}`}>
                                                Status: {loc.status}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Custom Zoom Controls */}
            <div className="absolute bottom-8 right-8 z-[1000] flex flex-col gap-2">
                <button
                    onClick={() => {
                        const map = (window as any).leafletMap;
                        if (map) map.zoomIn();
                    }}
                    className="w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all border border-slate-200"
                >
                    <span className="text-2xl font-bold">+</span>
                </button>
                <button
                    onClick={() => {
                        const map = (window as any).leafletMap;
                        if (map) map.zoomOut();
                    }}
                    className="w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all border border-slate-200"
                >
                    <span className="text-2xl font-bold">−</span>
                </button>
            </div>
        </div>
    );
}
