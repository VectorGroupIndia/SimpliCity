/**
 * Represents the different roles a user can have within the system.
 * This enum follows CMMI Level 5 standards for clear and managed type definitions.
 */
export enum UserRole {
  CITIZEN = 'Citizen',
  GOVERNMENT_OFFICIAL = 'Government Official',
  NGO = 'NGO Representative',
  ADMIN = 'Platform Administrator',
  JOURNALIST = 'Journalist',
  CSR = 'CSR Representative',
  // FIX: Corrected typo from HOUSING_SSOCIETY to HOUSING_SOCIETY.
  HOUSING_SOCIETY = 'Housing Society Rep',
  COMMUNITY_LEADER = 'Community Leader',
  SCHOOL = 'School Representative', // Added for broadcast targeting
  MEDIA = 'Media', // Alias for Journalist for clarity
}

/**
 * Represents a user of the platform.
 * The structure is designed for scalability and data integrity.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  // Fields for government hierarchy
  governmentLevel?: 'Local' | 'State' | 'Central';
  department?: 'Water' | 'Electricity' | 'Fire' | 'Police' | 'Traffic Police' | 'Administration' | 'Cleaning';
  zone?: string;
  isGovAdmin?: boolean;
}

/**
 * Represents the status of a citizen's submission.
 * These statuses provide a clear workflow for issue resolution, aligning with ITIL principles for service management.
 */
export enum SubmissionStatus {
  SUBMITTED = 'Submitted',
  IN_REVIEW = 'In Review',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  CLOSED = 'Closed',
}

/**
 * Defines the priority level of a submission, set by government officials.
 */
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical',
}


/**
 * Represents a single event in the history of a submission's status.
 */
export interface StatusHistoryItem {
  status: SubmissionStatus;
  date: string;
  notes?: string;
  updatedBy: string; // e.g., "Meera Desai, Administration"
}

/**
 * Represents a comment made by a government official on a submission.
 */
export interface OfficialComment {
  comment: string;
  author: {
    name: string;
    department?: string;
  };
  date: string;
}

/**
 * Represents a single submission made by a citizen.
 * This data structure is central to the platform's functionality.
 */
export interface Submission {
  id: string;
  title: string;
  description: string;
  category: string;
  author: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  status: SubmissionStatus;
  upvotes: number;
  commentsCount: number;
  location: string;
  imageUrl?: string;
  createdAt: string;
  submissionType?: 'Issue' | 'Campaign';
  // New fields for detailed view
  statusHistory?: StatusHistoryItem[];
  officialComments?: OfficialComment[];
  // New fields for advanced workflow
  priority?: Priority;
  estimatedResolutionDate?: string;
  assignedDepartment?: string;
}

/**
 * Defines the type for page navigation within the application.
 */
export type Page = 'home' | 'about' | 'contact' | 'public-dashboard' | 'data-dashboard' | 'map' | 'how-to-use' | 'ip-policy' | 'terms-conditions' | 'privacy-policy' | 'data-policy' | 'profile' | 'submissions' | 'admin-dashboard' | 'admin-profile-settings' | 'citizen-dashboard' | 'government-dashboard' | 'community-dashboard' | 'service-matrix' | 'audit-log' | 'escalation-matrix';

/**
 * Represents the type of a broadcast message for alerts and announcements.
 */
export enum MessageType {
  GENERAL = 'General Notice',
  ALERT = 'Important Alert',
  EMERGENCY = 'Emergency Broadcast',
}

/**
 * NEW: Defines the possible delivery channels for a broadcast.
 */
export enum DeliveryChannel {
  RSS = 'RSS',
  PUSH = 'Push Notification',
  SMS = 'SMS',
  WHATSAPP = 'WhatsApp',
  IVR = 'IVR',
}

/**
 * NEW: Defines the target devices for a broadcast.
 */
export enum TargetDevice {
  MOBILE = 'Mobile',
  LAPTOP = 'Laptop',
  PUBLIC_BOARD = 'Public Digital Boards',
}

/**
 * Represents a broadcast message sent by a government official.
 */
export interface BroadcastMessage {
  id: string;
  title: string;
  content: string;
  type: MessageType;
  sender: {
    name: string;
    department: string;
  };
  createdAt: string;
  // Targeting information
  targetRoles: UserRole[];
  targetZone?: 'All' | 'North Zone' | 'South Zone' | 'East Zone' | 'West Zone';
  targetCategory?: string; // e.g., 'Water', 'Electricity'
  // New fields for multi-channel communication
  deliveryChannels?: DeliveryChannel[];
  targetDevices?: TargetDevice[];
}

/**
 * NEW: Defines the structure for a single entry in the admin audit log.
 */
export interface AuditLogEntry {
  id: string;
  action: 'User Role Updated' | 'Platform Setting Changed' | 'Submission Deleted' | 'Broadcast Sent';
  details: string;
  adminId: string;
  adminName: string;
  timestamp: string;
}

/**
 * NEW: Defines a single level in the escalation matrix.
 */
export interface EscalationLevel {
  level: number;
  title: string;
  contactPerson: string;
  contactDetails: string;
  resolutionTimeframe: string;
}

/**
 * NEW: Defines the structure for the escalation matrix, keyed by department.
 */
export type EscalationMatrix = {
  [department: string]: EscalationLevel[];
};