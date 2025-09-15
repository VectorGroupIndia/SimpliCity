import React, { useState } from 'react';
import { MAP_DATA } from '../../constants';
import { PoliceIcon, HospitalIcon, SchoolIcon, TrafficIcon, PollutionIcon, LocationMarkerIcon } from '../ui/Icons';

type MapLayer = 'police' | 'hospitals' | 'schools' | 'traffic' | 'pollution';

const layerConfig = {
    police: { label: 'Police Stations', icon: <PoliceIcon />, data: MAP_DATA.policeStations },
    hospitals: { label: 'Govt. Hospitals', icon: <HospitalIcon />, data: MAP_DATA.hospitals },
    schools: { label: 'Govt. Schools', icon: <SchoolIcon />, data: MAP_DATA.schools },
    traffic: { label: 'Live Traffic', icon: <TrafficIcon />, data: MAP_DATA.traffic },
    pollution: { label: 'Air Quality', icon: <PollutionIcon />, data: MAP_DATA.pollution },
};

const MapLayerToggle: React.FC<{ layer: MapLayer; activeLayer: MapLayer | null; onToggle: (layer: MapLayer) => void; }> = ({ layer, activeLayer, onToggle }) => {
    const { label, icon } = layerConfig[layer];
    const isActive = activeLayer === layer;
    return (
        <button
            onClick={() => onToggle(layer)}
            className={`w-full flex items-center p-3 rounded-lg text-left transition-colors ${isActive ? 'bg-brand-primary text-white shadow-md' : 'bg-gray-100 hover:bg-gray-200'}`}
        >
            <span className="mr-3">{icon}</span>
            <span className="font-medium">{label}</span>
        </button>
    );
};

const MapDataDisplay: React.FC<{ activeLayer: MapLayer | null }> = ({ activeLayer }) => {
    if (!activeLayer) {
        return <div className="p-4 text-center text-gray-500 rounded-lg bg-gray-50">Select a layer to display information.</div>;
    }

    const { label, data } = layerConfig[activeLayer];

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-brand-dark mb-4">{label}</h3>
            <ul className="space-y-3">
                {data.map((item, index) => (
                    <li key={index} className="bg-gray-50 p-3 rounded-md border border-gray-200 text-sm flex items-start">
                        <LocationMarkerIcon className="h-5 w-5 mr-3 text-brand-secondary flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold text-gray-800">{item.name}</p>
                            <p className="text-gray-600">{item.address || `Status: ${item.status}`}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};


export const MapPage: React.FC = () => {
    const [activeLayer, setActiveLayer] = useState<MapLayer | null>('police');

    const handleToggleLayer = (layer: MapLayer) => {
        setActiveLayer(prev => (prev === layer ? null : layer));
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-brand-dark">Civic Map</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Explore points of interest and live data in your city.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Layer Controls & Data Display */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                             <h2 className="text-xl font-semibold text-brand-dark mb-4">Map Layers</h2>
                            <div className="space-y-3">
                                {(Object.keys(layerConfig) as MapLayer[]).map(layer => (
                                    <MapLayerToggle key={layer} layer={layer} activeLayer={activeLayer} onToggle={handleToggleLayer} />
                                ))}
                            </div>
                        </div>
                        <MapDataDisplay activeLayer={activeLayer} />
                    </div>

                    {/* Map Visualization */}
                    <div className="lg:col-span-8 bg-white p-4 rounded-lg shadow-lg">
                         <h2 className="text-xl font-semibold text-brand-dark mb-4">Map View</h2>
                         <div className="relative aspect-video bg-gray-200 rounded-md overflow-hidden">
                             <img src="https://placehold.co/800x450/e3f2fd/0d47a1?text=Simulated+City+Map" alt="Simulated City Map" className="w-full h-full object-cover" />
                             <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                                 <p className="text-white text-2xl font-bold p-4 bg-black bg-opacity-50 rounded-md">MAP VISUALIZATION AREA</p>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
