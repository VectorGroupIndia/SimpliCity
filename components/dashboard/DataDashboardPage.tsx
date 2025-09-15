import React, { useContext } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ENVIRONMENTAL_DATA, CIVIC_ENGAGEMENT_DATA } from '../../constants';
import { WindIcon, RainIcon, UsersIcon, RecycleIcon, DocumentTextIcon, CheckCircleIcon } from '../ui/Icons';
import { AuthContext } from '../../context/AuthContext';
import { UserRole } from '../../types';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className="p-3 rounded-full bg-brand-light text-brand-primary mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-brand-dark">{value}</p>
        </div>
    </div>
);

const RestrictedContent: React.FC = () => (
    <div className="border-t border-gray-300 pt-8 mt-8">
        <h2 className="text-2xl font-semibold text-brand-dark mb-4">Citizen Engagement Analytics</h2>
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="max-w-md mx-auto">
                <svg className="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">Access Restricted</h3>
                <p className="mt-1 text-sm text-gray-500">
                    Detailed citizen engagement analytics are available only to Government Officials, Platform Administrators, and accredited Journalists.
                </p>
            </div>
        </div>
    </div>
);

export const DataDashboardPage: React.FC = () => {
    const { stats: envStats, monthlyData, cropProduction } = ENVIRONMENTAL_DATA;
    const { stats: engagementStats, submissionTrend, submissionsByCategory } = CIVIC_ENGAGEMENT_DATA;
    const COLORS = ['#0D47A1', '#1976D2', '#FFC107', '#4CAF50', '#8BC34A', '#F44336'];
    
    const authContext = useContext(AuthContext);
    const user = authContext?.user;

    const canViewEngagementData = user && [UserRole.GOVERNMENT_OFFICIAL, UserRole.ADMIN, UserRole.JOURNALIST].includes(user.role);

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-brand-dark mb-8">Civic Data Dashboard (Open Data)</h1>
                
                {/* Section 1: Environmental & Civic Overview */}
                <h2 className="text-2xl font-semibold text-brand-dark mb-4">City Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard title="Air Quality Index (AQI)" value={envStats.aqi} icon={<WindIcon />} />
                    <StatCard title="Annual Rainfall" value={envStats.rainfall} icon={<RainIcon />} />
                    <StatCard title="City Population (Est.)" value={envStats.population} icon={<UsersIcon />} />
                    <StatCard title="Waste Recycled" value={envStats.wasteRecycled} icon={<RecycleIcon />} />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
                    <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-brand-dark mb-4">Monthly Waste Management (in Tons)</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="waste" name="Total Waste" fill="#FFC107" />
                                <Bar dataKey="recycled" name="Recycled" fill="#0D47A1" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                     <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold text-brand-dark mb-4">Crop Production (in 1000 Tons)</h3>
                        <ResponsiveContainer width="100%" height={300}>
                           <PieChart>
                                <Pie
                                    data={cropProduction}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={110}
                                    fill="#8884d8"
                                    dataKey="value"
                                    nameKey="name"
                                    label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {cropProduction.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Section 2: Citizen Engagement Analytics */}
                {canViewEngagementData ? (
                    <div className="border-t border-gray-300 pt-8 mt-8">
                      <h2 className="text-2xl font-semibold text-brand-dark mb-4">Citizen Engagement Analytics</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                          <StatCard title="Total Submissions" value={engagementStats.totalSubmissions.toString()} icon={<DocumentTextIcon />} />
                          <StatCard title="Resolution Rate" value={engagementStats.resolutionRate} icon={<CheckCircleIcon />} />
                      </div>
    
                      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                          <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
                              <h3 className="text-xl font-semibold text-brand-dark mb-4">Submissions Trend (Last 6 Months)</h3>
                              <ResponsiveContainer width="100%" height={300}>
                                  <LineChart data={submissionTrend}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="name" />
                                      <YAxis />
                                      <Tooltip />
                                      <Legend />
                                      <Line type="monotone" dataKey="count" name="New Submissions" stroke="#0D47A1" strokeWidth={2} activeDot={{ r: 8 }} />
                                  </LineChart>
                              </ResponsiveContainer>
                          </div>
                          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                              <h3 className="text-xl font-semibold text-brand-dark mb-4">Submissions by Category</h3>
                              <ResponsiveContainer width="100%" height={300}>
                                  <PieChart>
                                      <Pie
                                          data={submissionsByCategory}
                                          cx="50%"
                                          cy="50%"
                                          labelLine={false}
                                          innerRadius={60}
                                          outerRadius={110}
                                          fill="#8884d8"
                                          paddingAngle={5}
                                          dataKey="value"
                                          nameKey="name"
                                          label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                                      >
                                          {submissionsByCategory.map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                          ))}
                                      </Pie>
                                      <Tooltip />
                                  </PieChart>
                              </ResponsiveContainer>
                          </div>
                      </div>
                    </div>
                ) : (
                    <RestrictedContent />
                )}
            </div>
        </div>
    );
};