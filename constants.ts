import { User, UserRole, Submission, SubmissionStatus, Priority, BroadcastMessage, MessageType, DeliveryChannel, TargetDevice, AuditLogEntry, EscalationMatrix } from './types';

// Predefined users for demonstration purposes, simulating a user database.
// This supports the multi-user role requirement.
export const PREDEFINED_USERS: User[] = [
  { id: 'u1', name: 'Ananya Sharma', email: 'citizen@example.com', role: UserRole.CITIZEN, avatarUrl: 'https://picsum.photos/seed/u1/200', zone: 'South Zone' },
  // Government Officials
  { 
    id: 'u2', name: 'Ravi Kumar', email: 'official.local.water@example.com', role: UserRole.GOVERNMENT_OFFICIAL, 
    avatarUrl: 'https://picsum.photos/seed/u2/200',
    governmentLevel: 'Local',
    department: 'Water',
    zone: 'South Zone',
    isGovAdmin: false
  },
  { 
    id: 'u6', name: 'Sanjay Verma', email: 'admin.local.police@example.com', role: UserRole.GOVERNMENT_OFFICIAL, 
    avatarUrl: 'https://picsum.photos/seed/u6/200',
    governmentLevel: 'Local',
    department: 'Police',
    zone: 'West Zone',
    isGovAdmin: true
  },
  { 
    id: 'u7', name: 'Meera Desai', email: 'official.state.admin@example.com', role: UserRole.GOVERNMENT_OFFICIAL, 
    avatarUrl: 'https://picsum.photos/seed/u7/200',
    governmentLevel: 'State',
    department: 'Administration'
  },
  { 
    id: 'u8', name: 'Arjun Singh', email: 'official.central.admin@example.com', role: UserRole.GOVERNMENT_OFFICIAL, 
    avatarUrl: 'https://picsum.photos/seed/u8/200',
    governmentLevel: 'Central',
    department: 'Administration'
  },
  {
    id: 'u12', name: 'Kavita Rao', email: 'official.local.cleaning@example.com', role: UserRole.GOVERNMENT_OFFICIAL, 
    avatarUrl: 'https://picsum.photos/seed/u12/200',
    governmentLevel: 'Local',
    department: 'Cleaning',
    zone: 'South Zone',
    isGovAdmin: false
  },
  // Community & NGO Roles
  { id: 'u3', name: 'Priya Singh', email: 'ngo@example.com', role: UserRole.NGO, avatarUrl: 'https://picsum.photos/seed/u3/200' },
  { id: 'u9', name: 'Deepa Iyer', email: 'csr@example.com', role: UserRole.CSR, avatarUrl: 'https://picsum.photos/seed/u9/200' },
  { id: 'u10', name: 'Rajesh Gupta', email: 'housing.society@example.com', role: UserRole.HOUSING_SOCIETY, avatarUrl: 'https://picsum.photos/seed/u10/200' },
  { id: 'u11', name: 'Sunita Patil', email: 'community.leader@example.com', role: UserRole.COMMUNITY_LEADER, avatarUrl: 'https://picsum.photos/seed/u11/200' },
  // Other Platform Roles
  { id: 'u4', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN, avatarUrl: 'https://picsum.photos/seed/u4/200' },
  { id: 'u5', name: 'Vikram Mehta', email: 'journalist@example.com', role: UserRole.MEDIA, avatarUrl: 'https://picsum.photos/seed/u5/200' },
  { id: 'u13', name: 'Principal Sharma', email: 'school@example.com', role: UserRole.SCHOOL, avatarUrl: 'https://picsum.photos/seed/u13/200' },
];

// Mock submissions to populate dashboards, demonstrating the core data of the platform.
export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 's1',
    title: 'Broken Streetlight on MG Road',
    description: 'The streetlight at the corner of MG Road and 5th Avenue has been out for over a week, making the area unsafe at night.',
    category: 'Public Works',
    author: { id: 'u1', name: 'Ananya Sharma', avatarUrl: 'https://picsum.photos/seed/u1/200' },
    status: SubmissionStatus.IN_PROGRESS,
    upvotes: 128,
    commentsCount: 12,
    location: 'Bangalore, KA',
    imageUrl: 'https://picsum.photos/seed/s1/800/600',
    createdAt: '2024-07-15T10:00:00Z',
    submissionType: 'Issue',
    priority: Priority.MEDIUM,
    assignedDepartment: 'Electricity',
    estimatedResolutionDate: '2024-08-05T17:00:00Z',
    statusHistory: [
      { status: SubmissionStatus.SUBMITTED, date: '2024-07-15T10:00:00Z', notes: 'Submission received by the system.', updatedBy: 'System' },
      { status: SubmissionStatus.IN_REVIEW, date: '2024-07-16T11:30:00Z', notes: 'Assigned to Public Works department.', updatedBy: 'Meera Desai, Administration' },
      { status: SubmissionStatus.IN_PROGRESS, date: '2024-07-18T09:00:00Z', notes: 'Repair crew has been dispatched.', updatedBy: 'Arjun Singh, Electricity Dept.' }
    ],
    officialComments: [
      {
        comment: 'We have received your submission and it is currently under review. Thank you for bringing this to our attention.',
        author: { name: 'Meera Desai', department: 'Administration' },
        date: '2024-07-16T12:00:00Z'
      },
      {
        comment: 'A team has been scheduled to inspect the streetlight. We expect to have it resolved within the next 72 hours.',
        author: { name: 'Arjun Singh', department: 'Electricity' },
        date: '2024-07-18T09:15:00Z'
      }
    ]
  },
  {
    id: 's4',
    title: 'Drainage blockage due to water leakage',
    description: 'There is a major water leakage near the main market, which has caused the entire drainage system to get blocked. This is causing a foul smell and is a health hazard.',
    category: 'Sanitation',
    author: { id: 'u1', name: 'Ananya Sharma', avatarUrl: 'https://picsum.photos/seed/u1/200' },
    status: SubmissionStatus.IN_PROGRESS,
    upvotes: 95,
    commentsCount: 8,
    location: 'Bangalore, KA',
    imageUrl: 'https://picsum.photos/seed/s4/800/600',
    createdAt: '2024-07-24T11:00:00Z',
    submissionType: 'Issue',
    priority: Priority.HIGH,
    assignedDepartment: 'Cleaning',
    estimatedResolutionDate: '2024-07-30T17:00:00Z',
    statusHistory: [
      { status: SubmissionStatus.SUBMITTED, date: '2024-07-24T11:00:00Z', notes: 'Submission received and flagged for immediate review due to health hazard.', updatedBy: 'System' },
      { status: SubmissionStatus.IN_REVIEW, date: '2024-07-24T12:30:00Z', notes: 'Issue assessed. Assigning to Water Department to investigate the leakage source.', updatedBy: 'Meera Desai, Administration' },
      { status: SubmissionStatus.IN_PROGRESS, date: '2024-07-25T09:00:00Z', notes: 'Water leakage confirmed and pipeline is being repaired. Forwarding to Cleaning Department for blockage removal.', updatedBy: 'Ravi Kumar, Water' }
    ],
    officialComments: [
       {
        comment: 'Thank you for reporting this critical issue. We are investigating the water leakage immediately.',
        author: { name: 'Ravi Kumar', department: 'Water' },
        date: '2024-07-25T09:15:00Z'
      }
    ]
  },
  {
    id: 's2',
    title: 'Clean Koramangala Campaign',
    description: 'A community-driven campaign to clean up public spaces in Koramangala. We are looking for volunteers and support from the local municipality.',
    category: 'Sanitation',
    author: { id: 'u3', name: 'Priya Singh', avatarUrl: 'https://picsum.photos/seed/u3/200' },
    status: SubmissionStatus.SUBMITTED,
    upvotes: 215,
    commentsCount: 25,
    location: 'Bangalore, KA',
    createdAt: '2024-07-20T14:30:00Z',
    submissionType: 'Campaign',
    priority: Priority.LOW,
  },
  {
    id: 's3',
    title: 'Pothole Problem in Jayanagar',
    description: 'A large pothole near the main market is causing traffic issues and is a hazard for two-wheelers. It needs immediate attention.',
    category: 'Roads & Transport',
    author: { id: 'u1', name: 'Ananya Sharma', avatarUrl: 'https://picsum.photos/seed/u1/200' },
    status: SubmissionStatus.RESOLVED,
    upvotes: 75,
    commentsCount: 5,
    location: 'Bangalore, KA',
    createdAt: '2024-07-22T09:00:00Z',
    submissionType: 'Issue',
    priority: Priority.CRITICAL,
    assignedDepartment: 'Roads & Transport',
    statusHistory: [
      { status: SubmissionStatus.SUBMITTED, date: '2024-07-22T09:00:00Z', updatedBy: 'System' },
      { status: SubmissionStatus.IN_PROGRESS, date: '2024-07-22T14:00:00Z', notes: 'Team dispatched for repair.', updatedBy: 'Meera Desai, Administration' },
      { status: SubmissionStatus.RESOLVED, date: '2024-07-23T17:00:00Z', notes: 'Pothole has been filled and the road is safe for travel.', updatedBy: 'Meera Desai, Administration' },
    ]
  },
];

// Mock broadcast messages for the new communication system.
export const MOCK_BROADCASTS: BroadcastMessage[] = [
  {
    id: 'b1',
    title: 'Planned Water Outage for Maintenance',
    content: 'Please be advised that there will be a planned water outage in the South Zone on July 30th from 9 AM to 5 PM for essential pipeline maintenance. We apologize for the inconvenience.',
    type: MessageType.ALERT,
    sender: { name: 'Ravi Kumar', department: 'Water' },
    createdAt: '2024-07-28T14:00:00Z',
    targetRoles: [UserRole.CITIZEN, UserRole.HOUSING_SOCIETY],
    targetZone: 'South Zone',
    targetCategory: 'Water',
    deliveryChannels: [DeliveryChannel.SMS, DeliveryChannel.WHATSAPP, DeliveryChannel.PUSH],
    targetDevices: [TargetDevice.MOBILE],
  },
  {
    id: 'b2',
    title: 'City-Wide Monsoon Preparedness Drive',
    content: 'The city administration is launching a monsoon preparedness campaign. Citizens are advised to clear drains, trim trees, and secure loose items. For assistance, contact the helpline.',
    type: MessageType.GENERAL,
    sender: { name: 'Meera Desai', department: 'Administration' },
    createdAt: '2024-07-27T10:00:00Z',
    targetRoles: [UserRole.CITIZEN, UserRole.NGO, UserRole.MEDIA],
    targetZone: 'All',
    deliveryChannels: [DeliveryChannel.RSS, DeliveryChannel.PUSH],
    targetDevices: [TargetDevice.MOBILE, TargetDevice.LAPTOP],
  },
  {
    id: 'b3',
    title: 'Emergency Road Closure: MG Road Flyover',
    content: 'The MG Road flyover is closed until further notice due to a structural concern. Please use alternate routes. Traffic police have been deployed to manage congestion.',
    type: MessageType.EMERGENCY,
    sender: { name: 'Sanjay Verma', department: 'Police' },
    createdAt: '2024-07-29T08:00:00Z',
    targetRoles: [UserRole.CITIZEN, UserRole.MEDIA],
    targetZone: 'All',
    targetCategory: 'Roads & Transport',
    deliveryChannels: [DeliveryChannel.SMS, DeliveryChannel.PUSH, DeliveryChannel.IVR],
    targetDevices: [TargetDevice.MOBILE, TargetDevice.PUBLIC_BOARD],
  }
];

// NEW: Mock data for the Admin Audit Log
export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
    {
        id: 'al1',
        action: 'Platform Setting Changed',
        details: 'Enabled Maintenance Mode.',
        adminId: 'u4',
        adminName: 'Admin User',
        timestamp: '2024-07-29T10:05:21Z'
    },
    {
        id: 'al2',
        action: 'User Role Updated',
        details: "Changed user 'Priya Singh' (u3) from Citizen to NGO Representative.",
        adminId: 'u4',
        adminName: 'Admin User',
        timestamp: '2024-07-28T15:30:10Z'
    },
    {
        id: 'al3',
        action: 'Submission Deleted',
        details: 'Deleted submission "Spam Post" (s-spam123) due to policy violation.',
        adminId: 'u4',
        adminName: 'Admin User',
        timestamp: '2024-07-28T11:20:00Z'
    },
    {
        id: 'al4',
        action: 'Broadcast Sent',
        details: 'Sent broadcast "City-Wide Monsoon Preparedness Drive".',
        adminId: 'u4',
        adminName: 'Admin User',
        timestamp: '2024-07-27T10:00:00Z'
    },
     {
        id: 'al5',
        action: 'Platform Setting Changed',
        details: 'Set Platform Name to "Civic Voice Bangalore".',
        adminId: 'u4',
        adminName: 'Admin User',
        timestamp: '2024-07-26T09:00:00Z'
    },
];

// NEW: Granular data for localities, replacing broad zone data.
export const LOCALITY_DATA = [
    {
        name: 'Akurdi',
        pincode: '411035',
        searchKeys: ['akurdi', '411035'],
        city: 'Pimpri-Chinchwad, Pune',
        zone: 'Zone A',
        profile: {
            population: '120,000',
            crimeRate: 'Low',
            connectivity: 'Excellent (Railway, Bus)',
            amenities: {
                gardens: 8,
                schools: 15,
                hospitals: 4,
            },
            employmentSectors: [
                { name: 'Manufacturing', value: 50 },
                { name: 'Education', value: 20 },
                { name: 'IT & Services', value: 15 },
                { name: 'Retail', value: 10 },
                { name: 'Other', value: 5 },
            ]
        },
        services: [
            { name: 'PCMC Ward Office (Akurdi)', contact: '020-27654321', hours: 'Mon-Sat, 10am-5:30pm' },
            { name: 'MSEDCL Bill Payment (Akurdi)', link: '#', linkText: 'Pay Online' },
            { name: 'YCM Hospital', contact: '020-67332222', hours: '24/7 Emergency' },
            { name: 'Akurdi Police Station', contact: '100', hours: '24/7 Helpline' },
        ]
    },
    {
        name: 'Koramangala',
        pincode: '560095',
        searchKeys: ['koramangala', '560095', 'south zone'],
        city: 'Bangalore',
        zone: 'South Zone', // Mapped to Ananya Sharma's profile
        profile: {
            population: '210,000',
            crimeRate: 'Medium',
            connectivity: 'Good (Metro, Bus)',
            amenities: {
                gardens: 12,
                schools: 20,
                hospitals: 7,
            },
            employmentSectors: [
                { name: 'IT & Startups', value: 55 },
                { name: 'Retail & Hospitality', value: 25 },
                { name: 'Finance', value: 10 },
                { name: 'Healthcare', value: 5 },
                { name: 'Other', value: 5 },
            ]
        },
        services: [
            { name: 'Water Supply Office (South)', contact: '080-12345678', hours: 'Mon-Fri, 9am-5pm' },
            { name: 'Electricity Grievances (South)', contact: '1912', hours: '24/7 Helpline' },
            { name: 'Koramangala Police Station', contact: '080-22942541', hours: '24/7' },
            { name: 'St. John\'s Medical College Hospital', contact: '080-22065000', hours: '24/7 Emergency' },
        ]
    },
    {
        name: 'Wakad',
        pincode: '411057',
        searchKeys: ['wakad', '411057'],
        city: 'Pimpri-Chinchwad, Pune',
        zone: 'Zone D',
        profile: {
            population: '180,000',
            crimeRate: 'Low',
            connectivity: 'Good (Bus)',
            amenities: {
                gardens: 10,
                schools: 18,
                hospitals: 5,
            },
            employmentSectors: [
                { name: 'IT & Services', value: 60 },
                { name: 'Real Estate', value: 15 },
                { name: 'Retail', value: 15 },
                { name: 'Education', value: 5 },
                { name: 'Other', value: 5 },
            ]
        },
        services: [
            { name: 'Hinjawadi Industries Association', link: '#', linkText: 'Visit Website' },
            { name: 'Wakad Police Station', contact: '020-27509100', hours: '24/7' },
            { name: 'PCMC Water Supply (Wakad)', contact: '1800-233-0506', hours: '24/7 Helpline' },
            { name: 'Lifepoint Multispeciality Hospital', contact: '020-66329999', hours: '24/7 Emergency' },
        ]
    }
];

// NEW: Data for Escalation Matrix
export const ESCALATION_MATRIX: EscalationMatrix = {
    'Water': [
        { level: 1, title: 'Junior Engineer', contactPerson: 'Mr. Alok Verma', contactDetails: 'je.water@gov.in', resolutionTimeframe: '5 business days' },
        { level: 2, title: 'Assistant Engineer', contactPerson: 'Ms. Sunita Rao', contactDetails: 'ae.water@gov.in', resolutionTimeframe: '3 additional business days' },
        { level: 3, title: 'Executive Engineer', contactPerson: 'Mr. Ramesh Prasad', contactDetails: 'ee.water@gov.in', resolutionTimeframe: '2 additional business days' },
    ],
    'Electricity': [
        { level: 1, title: 'Line Inspector', contactPerson: 'Mr. Rajesh Kumar', contactDetails: 'li.electricity@gov.in', resolutionTimeframe: '48 hours' },
        { level: 2, title: 'Sub-Divisional Officer', contactPerson: 'Mr. Anand Desai', contactDetails: 'sdo.electricity@gov.in', resolutionTimeframe: '3 business days' },
        { level: 3, title: 'Divisional Engineer', contactPerson: 'Ms. Priya Sharma', contactDetails: 'de.electricity@gov.in', resolutionTimeframe: '2 additional business days' },
    ],
    'Cleaning': [
        { level: 1, title: 'Sanitary Inspector', contactPerson: 'Mr. Suresh Jadhav', contactDetails: 'si.cleaning@gov.in', resolutionTimeframe: '24 hours' },
        { level: 2, title: 'Chief Sanitary Inspector', contactPerson: 'Ms. Geeta Singh', contactDetails: 'csi.cleaning@gov.in', resolutionTimeframe: '2 business days' },
        { level: 3, title: 'Health Officer', contactPerson: 'Dr. Vikram Patil', contactDetails: 'ho.cleaning@gov.in', resolutionTimeframe: '3 additional business days' },
    ],
    'Roads & Transport': [
         { level: 1, title: 'Junior Engineer (Roads)', contactPerson: 'Mr. Mohan Gupta', contactDetails: 'je.roads@gov.in', resolutionTimeframe: '7 business days' },
         { level: 2, title: 'Assistant Engineer (Roads)', contactPerson: 'Ms. Divya Nair', contactDetails: 'ae.roads@gov.in', resolutionTimeframe: '4 additional business days' },
         { level: 3, title: 'Executive Engineer (Roads)', contactPerson: 'Mr. Sanjay Reddy', contactDetails: 'ee.roads@gov.in', resolutionTimeframe: '3 additional business days' },
    ]
};


// ISO 639-1 codes for major Indian languages for the language selection dropdown.
export const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'te', name: 'తెలుగు (Telugu)' },
  { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', name: 'മലയാളം (Malayalam)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
];

export const POLICIES = {
  'ip-policy': {
    title: 'Intellectual Property Policy',
    content: 'This document outlines the intellectual property rights related to content submitted on the Civic Voice platform. User-generated content remains the property of the user, but you grant Civic Voice a license to use it for platform purposes...'
  },
  'terms-conditions': {
    title: 'Terms and Conditions',
    content: 'By using Civic Voice, you agree to these terms and conditions. This includes rules of conduct, platform usage guidelines, and limitations of liability. Please read carefully...'
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    content: 'Your privacy is important to us. This policy explains what personal data we collect, how we use it, and your rights regarding your data. We are committed to protecting your information in compliance with all relevant regulations...'
  },
  'data-policy': {
    title: 'Data Policy',
    content: 'This policy describes how we handle the data generated on our platform. We focus on data security, anonymization for public reports, and ethical use of insights derived from citizen feedback...'
  },
  'how-to-use': {
    title: 'How to Use This Platform',
    content: 'A step-by-step guide to using Civic Voice. Learn how to sign up, submit an issue, track its progress, and engage with your community to make a collective impact...'
  },
};

// NEW DATA for Public Dashboard
export const PUBLIC_INFO_CATEGORIES = [
    {
        title: 'RTO Services (Vehicle Registration)',
        description: 'Information on registering a new private vehicle.',
        details: '1. Obtain Form 20. 2. Submit proof of address, identity, and vehicle insurance. 3. Pay the registration fee and road tax. 4. Vehicle will be inspected by an RTO officer. 5. Receive Registration Certificate (RC) within 7-10 working days.'
    },
    {
        title: 'Electricity Connection (Residential)',
        description: 'Procedure for applying for a new domestic electricity connection.',
        details: '1. Fill out the application form at the nearest sub-divisional office. 2. Submit ownership proof, identity proof, and a passport-sized photograph. 3. A feasibility study will be conducted by the department. 4. Pay the required security deposit and connection charges. 5. Meter installation will be completed within 15 days of payment.'
    },
    {
        title: 'Property Tax Payment',
        description: 'How to pay your annual property tax online.',
        details: '1. Visit the municipal corporation website. 2. Navigate to the "Property Tax" section. 3. Enter your Property ID or assessment number. 4. Verify the property details and tax amount. 5. Choose a payment method (Credit/Debit Card, Net Banking, UPI) and complete the transaction. 6. Download the payment receipt for your records.'
    },
];

// NEW DATA for Data Dashboard
export const ENVIRONMENTAL_DATA = {
    stats: {
        aqi: '112',
        rainfall: '650mm',
        population: '12.8M',
        wasteRecycled: '72%'
    },
    monthlyData: [
        { name: 'Jan', waste: 4200, recycled: 2900 },
        { name: 'Feb', waste: 3800, recycled: 2800 },
        { name: 'Mar', waste: 4500, recycled: 3200 },
        { name: 'Apr', waste: 4800, recycled: 3500 },
        { name: 'May', waste: 5100, recycled: 3700 },
        { name: 'Jun', waste: 5500, recycled: 4000 },
    ],
    cropProduction: [
        { name: 'Rice', value: 450 },
        { name: 'Wheat', value: 300 },
        { name: 'Sugarcane', value: 200 },
        { name: 'Cotton', value: 278 },
        { name: 'Pulses', value: 189 },
    ]
};

// NEW DATA for Data Dashboard enhancement
export const CIVIC_ENGAGEMENT_DATA = {
    stats: {
        totalSubmissions: 2345,
        resolutionRate: '82%',
    },
    submissionTrend: [
        { name: 'Jan', count: 320 },
        { name: 'Feb', count: 410 },
        { name: 'Mar', count: 350 },
        { name: 'Apr', count: 480 },
        { name: 'May', count: 510 },
        { name: 'Jun', count: 450 },
    ],
    submissionsByCategory: [
        { name: 'Public Works', value: 400 },
        { name: 'Roads & Transport', value: 300 },
        { name: 'Sanitation', value: 240 },
        { name: 'Public Safety', value: 180 },
        { name: 'Other', value: 120 },
    ]
};


// NEW DATA for Map Page
export const MAP_DATA = {
    policeStations: [
        { name: 'Central Police Station', address: '123, Main Street' },
        { name: 'North Division Station', address: '456, Park Avenue' },
        { name: 'South City Precinct', address: '789, Lake Road' },
    ],
    hospitals: [
        { name: 'City General Hospital', address: '101, Health Blvd' },
        { name: 'Victoria Public Hospital', address: '202, Queen\'s Way' },
    ],
    schools: [
        { name: 'National Public School', address: '303, Education Lane' },
        { name: 'Govt. Model Higher Secondary School', address: '404, Knowledge Park' },
    ],
    traffic: [
        { name: 'MG Road Junction', status: 'Heavy Congestion' },
        { name: 'Silicon Flyover', status: 'Moderate Traffic' },
    ],
    pollution: [
        { name: 'Industrial Area', status: 'AQI: 158 (Unhealthy)' },
        { name: 'City Center', status: 'AQI: 112 (Moderate)' },
        { name: 'Green Park', status: 'AQI: 45 (Good)' },
    ]
};

// NEW DATA for Service Matrix Page
export const SERVICE_PROVIDERS = [
    { id: 'p1', name: 'Mahavitaran (Electricity)', shortName: 'MSEDCL', zones: ['Zone-A', 'Zone-B', 'Zone-C', 'Zone-D', 'Zone-E', 'Zone-F', 'Zone-G', 'Zone-H'] },
    { id: 'p2', name: 'Pune Metro', shortName: 'METRO', zones: ['Zone-A', 'Zone-G', 'Zone-H'] },
    { id: 'p3', name: 'Govt. of Delhi (NCT)', shortName: 'NCTD', zones: [] }, // Example of an external body
    { id: 'p4', name: 'Pimpri Chinchwad Municipal Corp.', shortName: 'PCMC', zones: ['Zone-A', 'Zone-B', 'Zone-C', 'Zone-D', 'Zone-E', 'Zone-F', 'Zone-G', 'Zone-H'] },
    { id: 'p5', name: 'PMPML (Public Transport)', shortName: 'PMPML', zones: ['Zone-A', 'Zone-B', 'Zone-C', 'Zone-D', 'Zone-E', 'Zone-F', 'Zone-G', 'Zone-H'] },
    { id: 'p6', name: 'Pimpri-Chinchwad Police', shortName: 'POLICE', zones: ['Zone-A', 'Zone-B', 'Zone-C', 'Zone-D', 'Zone-E', 'Zone-F', 'Zone-G', 'Zone-H'] },
];

export const ZONES_DATA = [
    { id: 'Zone-A', name: 'Zone A', localities: 'Akurdi, Nigdi, Sambhaji Nagar, Shahunagar', color: 'bg-yellow-200', providers: ['p1', 'p2', 'p4', 'p5', 'p6'] },
    { id: 'Zone-B', name: 'Zone B', localities: 'Ravet, Kiwale, Mamurdi, Chinchwad', color: 'bg-purple-200', providers: ['p1', 'p4', 'p5', 'p6'] },
    { id: 'Zone-C', name: 'Zone C', localities: 'Kharalwadi, Moshi, Chikali, Indrayani Nagar', color: 'bg-pink-200', providers: ['p1', 'p4', 'p5', 'p6'] },
    { id: 'Zone-D', name: 'Zone D', localities: 'Wakad, Punawale, Pimple Saudagar, Pimple Gurav, Tathawade', color: 'bg-green-200', providers: ['p1', 'p4', 'p5', 'p6'] },
    { id: 'Zone-E', name: 'Zone E', localities: 'Bhosari, Dighi, Charholi, Bopkhel', color: 'bg-blue-200', providers: ['p1', 'p4', 'p5', 'p6'] },
    { id: 'Zone-F', name: 'Zone F', localities: 'Talawade, Rupeenagar, Triveninagar', color: 'bg-sky-300', providers: ['p1', 'p4', 'p5', 'p6'] },
    { id: 'Zone-G', name: 'Zone G', localities: 'Thergaon, Kalewadi, Rahatani, Pimpri', color: 'bg-teal-200', providers: ['p1', 'p2', 'p4', 'p5', 'p6'] },
    { id: 'Zone-H', name: 'Zone H', localities: 'Kasarwadi, Phugewadi, Dapodi, Sangavi', color: 'bg-rose-200', providers: ['p1', 'p2', 'p4', 'p5', 'p6'] },
];