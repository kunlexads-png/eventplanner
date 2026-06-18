export type EventCategory = 'Wedding' | 'Birthday' | 'Conference' | 'Seminar' | 'Concert' | 'Social' | 'Business';

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  venue: string;
  image: string;
  organizer: string;
  category: EventCategory;
  budget: number;
  guestLimit: number;
  status: EventStatus;
}

export type RSVPStatus = 'Attending' | 'Pending' | 'Declined';

export interface Guest {
  id: string;
  eventId: string;
  name: string;
  email: string;
  phone: string;
  rsvp: RSVPStatus;
  notes?: string;
}

export type ExpenseCategory = 'Venue' | 'Catering' | 'Decorations' | 'Marketing' | 'Entertainment' | 'Miscellaneous';

export interface Expense {
  id: string;
  eventId: string;
  category: ExpenseCategory;
  name: string;
  amount: number;
}

export type VendorCategory = 'Caterer' | 'Photographer' | 'DJ' | 'Venue' | 'Security' | 'Decorator';

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  email: string;
  phone: string;
  pricing: string; // e.g., "$150/hr" or "$2,000 flat"
  rating: number; // 1-5
  availability: 'Available' | 'Fully Booked';
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  eventId: string;
  title: string;
  deadline: string; // YYYY-MM-DD
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  category: 'General Admission' | 'VIP' | 'Early Bird';
  price: number;
  quantitySold: number;
  maxQuantity: number;
}

export interface Notification {
  id: string;
  type: 'reminder' | 'rsvp' | 'task' | 'budget' | 'vendor';
  message: string;
  timestamp: string;
  read: boolean;
}

export interface GalleryItem {
  id: string;
  eventId: string;
  url: string;
  type: 'image' | 'video';
  title: string;
}
