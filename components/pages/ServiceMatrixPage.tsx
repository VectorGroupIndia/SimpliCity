import React, { useState } from 'react';
import { SERVICE_PROVIDERS, ZONES_DATA } from '../../constants';

const ProviderLogo: React.FC<{ shortName: string }> = ({ shortName }) => (
    <div className="h-12 w-12 flex-shrink-0 bg-brand-light text-brand-primary font-bold flex items-center justify-center rounded-lg text-sm">
        {shortName}
    </div>
);

export const ServiceMatrixPage: React.FC = () => {
    const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
    const [selectedZone, setSelectedZone] = useState<string | null>(null);

    const handleProviderClick = (providerId: string) => {
        setSelectedProvider(prev => (prev === providerId ? null : providerId));
        setSelectedZone(null);
    };

    const handleZoneClick = (zoneId: string) => {
        setSelectedZone(prev => (prev === zoneId ? null : zoneId));
        setSelectedProvider(null);
    };

    const handleClear = () => {
        setSelectedProvider(null);
        setSelectedZone(null);
    };

    const isProviderDimmed = (providerId: string) => {
        if (!selectedZone) return false;
        const zone = ZONES_DATA.find(z => z.id === selectedZone);
        return !zone?.providers.includes(providerId);
    };

    const isZoneDimmed = (zoneId: string) => {
        if (!selectedProvider) return false;
        const provider = SERVICE_PROVIDERS.find(p => p.id === selectedProvider);
        return !provider?.zones.includes(zoneId);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-brand-dark">Service Integration Matrix</h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                        An interactive overview of service providers and their operational zones. Click on a provider or a zone to see the connections.
                    </p>
                    {(selectedProvider || selectedZone) && (
                         <button
                            onClick={handleClear}
                            className="mt-4 px-4 py-2 text-sm font-semibold bg-brand-accent text-brand-dark rounded-md hover:bg-yellow-400 transition-colors"
                        >
                            Clear Selection
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Service Providers List */}
                    <div className="lg:col-span-4 bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold text-brand-dark mb-4">Service Providers</h2>
                        <div className="space-y-3">
                            {SERVICE_PROVIDERS.map(provider => (
                                <button
                                    key={provider.id}
                                    onClick={() => handleProviderClick(provider.id)}
                                    className={`w-full flex items-center p-3 rounded-lg text-left border-2 transition-all duration-300 ${
                                        selectedProvider === provider.id ? 'border-brand-primary bg-brand-light scale-105' : 'border-transparent hover:bg-gray-100'
                                    } ${isProviderDimmed(provider.id) ? 'opacity-30' : 'opacity-100'}`}
                                >
                                    <ProviderLogo shortName={provider.shortName} />
                                    <span className="ml-4 font-medium text-gray-800">{provider.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Zones Map */}
                    <div className="lg:col-span-8 bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold text-brand-dark mb-4">City Zones</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {ZONES_DATA.map(zone => (
                                <button
                                    key={zone.id}
                                    onClick={() => handleZoneClick(zone.id)}
                                    className={`p-4 rounded-lg text-center border-2 transition-all duration-300 ${zone.color} ${
                                        selectedZone === zone.id ? 'border-brand-primary scale-105 shadow-md' : 'border-transparent'
                                    } ${isZoneDimmed(zone.id) ? 'opacity-30' : 'opacity-100'}`}
                                >
                                    <p className="font-bold text-gray-800">{zone.name}</p>
                                    <p className="text-xs text-gray-600 mt-1">{zone.localities}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
