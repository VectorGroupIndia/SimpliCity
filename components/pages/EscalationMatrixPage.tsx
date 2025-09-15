import React, { useState } from 'react';
import { ESCALATION_MATRIX } from '../../constants';
import { EscalationLevel } from '../../types';
import { UserCircleIcon, MailIcon, CalendarIcon, TrendingUpIcon } from '../ui/Icons';

const departments = Object.keys(ESCALATION_MATRIX);

const EscalationLevelCard: React.FC<{ levelData: EscalationLevel, isFirst: boolean, isLast: boolean }> = ({ levelData, isFirst, isLast }) => (
    <div className="relative flex items-start">
        {/* Timeline Line */}
        {!isLast && <div className="absolute left-6 top-8 w-0.5 h-full bg-gray-300" />}

        {/* Level Circle */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg z-10 ${isFirst ? 'bg-brand-primary' : 'bg-brand-secondary'}`}>
            {levelData.level}
        </div>

        {/* Card Content */}
        <div className="ml-6 bg-white p-6 rounded-lg border border-gray-200 shadow-sm w-full">
            <h3 className="text-lg font-bold text-brand-dark">{levelData.title}</h3>
            <p className="text-md text-gray-700 font-semibold">{levelData.contactPerson}</p>
            
            <div className="mt-4 border-t pt-4 space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                    <MailIcon className="h-5 w-5 mr-3 text-gray-400"/>
                    <a href={`mailto:${levelData.contactDetails}`} className="hover:underline">{levelData.contactDetails}</a>
                </div>
                <div className="flex items-center text-gray-600">
                    <CalendarIcon className="h-5 w-5 mr-3 text-gray-400"/>
                    <span>SLA: {levelData.resolutionTimeframe}</span>
                </div>
            </div>
        </div>
    </div>
);

export const EscalationMatrixPage: React.FC = () => {
    const [selectedDept, setSelectedDept] = useState<string>(departments[0]);

    const escalationPath = ESCALATION_MATRIX[selectedDept] || [];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <TrendingUpIcon className="mx-auto h-12 w-12 text-brand-primary"/>
                    <h1 className="mt-4 text-4xl font-bold text-brand-dark">Departmental Escalation Matrix</h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                        Understand the chain of command for issue resolution. If your issue is not resolved within the specified timeframe, contact the next level.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Department Selector */}
                    <div className="mb-8">
                        <label htmlFor="dept-select" className="block text-sm font-medium text-gray-700 mb-2">Select a Department:</label>
                        <select
                            id="dept-select"
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="block w-full pl-3 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm rounded-md shadow-sm"
                        >
                            {departments.map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                            ))}
                        </select>
                    </div>

                    {/* Escalation Path Display */}
                    {escalationPath.length > 0 ? (
                        <div className="space-y-8">
                            {escalationPath.map((level, index) => (
                                <EscalationLevelCard 
                                    key={level.level} 
                                    levelData={level}
                                    isFirst={index === 0}
                                    isLast={index === escalationPath.length - 1}
                                />
                            ))}
                        </div>
                    ) : (
                         <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
                            <p className="text-gray-600 font-semibold">No escalation matrix found for the selected department.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};