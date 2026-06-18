import { Event, Guest, Expense, Vendor, Task, Ticket, Notification, GalleryItem, EventCategory, EventStatus, RSVPStatus, ExpenseCategory, VendorCategory, TaskPriority, TaskStatus } from './types';

// Helper to generate IDs
const uuid = () => Math.random().toString(36).substring(2, 11);

const CATEGORIES: EventCategory[] = ['Wedding', 'Birthday', 'Conference', 'Seminar', 'Concert', 'Social', 'Business'];
const STATUSES: EventStatus[] = ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'];

const ORG_NAMES = ['Aria Sterling', 'Marcus Van', 'Elena Rostova', 'Dave Chappelle', 'Sophia Loren', 'Global Events Corp', 'TechSummit Inc.'];
const VENUES = [
  'Grand Ballroom, Hilton', 'Crystal Pavillion, Waterfront', 'Metropolitan Conference Center',
  'The Secret Garden, Hills', 'Downtown Amphitheater', 'Skyline Loft Studio', 'Vibe Arena, East',
  'Silicon Valley Hub', 'Starlight Lounge'
];

const EVENT_PICTURES: Record<EventCategory, string[]> = {
  Wedding: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
  ],
  Birthday: [
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80'
  ],
  Conference: [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80'
  ],
  Seminar: [
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
  ],
  Concert: [
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80'
  ],
  Social: [
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1496307653780-3aee179248ea?auto=format&fit=crop&w=800&q=80'
  ],
  Business: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
  ]
};

const VENDOR_NAMES: Record<VendorCategory, string[]> = {
  Caterer: ['Gourmet Delight Catering', 'Spice Symphony', 'Silver Spoon Chefs', 'Rustic Crumb Co.'],
  Photographer: ['Elysian Lens Photography', 'Starlight Captures', 'Vivid Memories Media', 'Focus Frame Pro'],
  DJ: ['DJ Soundwave', 'Beat Pulse Entertainment', 'Sonic Aura DJs', 'Mixmaster Flash'],
  Venue: ['The Hilton Plaza', 'Waterfront Crystal Atrium', 'Woodland Gardens Lodge', 'Downtown Skyline Loft'],
  Security: ['Shield Guard International', 'Ironclad Event Security', 'SafePass Stewards'],
  Decorator: ['Blossom & Bows Floral Design', 'Velvet & Vines Decor', 'Avant-Garde Event Design', 'Luxe Settings']
};

export function createInitialMockData() {
  const events: Event[] = [];
  const guests: Guest[] = [];
  const expenses: Expense[] = [];
  const vendors: Vendor[] = [];
  const tasks: Task[] = [];
  const tickets: Ticket[] = [];
  const notifications: Notification[] = [];
  const gallery: GalleryItem[] = [];

  // Generate Vendors
  const vendorCategories: VendorCategory[] = ['Caterer', 'Photographer', 'DJ', 'Venue', 'Security', 'Decorator'];
  let vendorIndex = 0;
  for (const cat of vendorCategories) {
    const names = VENDOR_NAMES[cat];
    for (let i = 0; i < names.length; i++) {
      const priceVal = Math.floor(Math.random() * 8 + 2) * 50;
      vendors.push({
        id: `v-${vendorIndex++}`,
        name: names[i],
        category: cat,
        email: `contact@${names[i].toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
        phone: `+1 (555) 01${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}`,
        pricing: i % 2 === 0 ? `$${priceVal}/hr` : `$${priceVal * 10} flat rate`,
        rating: 4.0 + Math.random() * 1.0,
        availability: Math.random() > 0.15 ? 'Available' : 'Fully Booked'
      });
    }
  }

  // Generate 52 events to exceed the 50+ threshold
  // Spread dates from -60 days to +90 days surrounding June 15, 2026
  const baseDate = new Date('2026-06-15');
  
  // Specific highlight events that look awesome
  const highlightEvents: Omit<Event, 'id'>[] = [
    {
      title: 'Elysian Rose Garden Wedding',
      description: 'A botanical wonderland ceremony followed by a black-tie evening banquet. Surrounded by blooming David Austin roses and strings of ambient Edison bulbs.',
      date: '2026-06-20',
      time: '16:00',
      venue: 'The Secret Garden, Hills',
      image: EVENT_PICTURES.Wedding[0],
      organizer: 'Aria Sterling',
      category: 'Wedding',
      budget: 45000,
      guestLimit: 150,
      status: 'Upcoming'
    },
    {
      title: 'Global Tech & Innovation Summit 2026',
      description: 'The premier annual gathering of tech visionaries, venture capital funds, product developers and engineers to discuss the next decade of scalable web systems, space computing, and local AI devices.',
      date: '2026-06-25',
      time: '09:00',
      venue: 'Metropolitan Conference Center',
      image: EVENT_PICTURES.Conference[0],
      organizer: 'Global Events Corp',
      category: 'Conference',
      budget: 125000,
      guestLimit: 500,
      status: 'Upcoming'
    },
    {
      title: 'Retro Synthwave Concert: Neon Nights',
      description: 'Immersive holographic concerts with pulsating electronic retro-future sounds, live bass lines, and neon light stages.',
      date: '2026-07-04',
      time: '20:00',
      venue: 'Downtown Amphitheater',
      image: EVENT_PICTURES.Concert[0],
      organizer: 'Marcus Van',
      category: 'Concert',
      budget: 35000,
      guestLimit: 1000,
      status: 'Upcoming'
    },
    {
      title: 'Creative Minds Design Seminar',
      description: 'An interactive afternoon talking about layout composition, typography rhythms, and the transition from skeletal mockups into fully realized visual masterpieces.',
      date: '2026-06-15',
      time: '14:00',
      venue: 'Skyline Loft Studio',
      image: EVENT_PICTURES.Seminar[0],
      organizer: 'Sophia Loren',
      category: 'Seminar',
      budget: 12000,
      guestLimit: 80,
      status: 'Ongoing'
    },
    {
      title: 'Annual Founders Gala',
      description: 'An premium networking dinner celebrating high growth tech startups and community builders. Fine dining and networking.',
      date: '2026-05-12',
      time: '19:00',
      venue: 'Grand Ballroom, Hilton',
      image: EVENT_PICTURES.Business[0],
      organizer: 'TechSummit Inc.',
      category: 'Business',
      budget: 60000,
      guestLimit: 200,
      status: 'Completed'
    }
  ];

  // Insert highlights
  highlightEvents.forEach((he, idx) => {
    events.push({
      id: `e-${idx + 1}`,
      ...he
    });
  });

  // Programmatically generate remaining 47 events
  const CATEGORY_WORDS: Record<EventCategory, string[]> = {
    Wedding: ['Royal Marriage Ceremony', 'Ethereal Forest Union', 'Classic Ballroom Wedding', 'Sunset Coastal Vows'],
    Birthday: ['Sweet Sixteen Sparkle', 'Quarter-Life Bash', 'Vintage 50th Jubilee', 'Superhero Toddler Party'],
    Conference: ['AI Foundations Forum', 'Web Dev Summit', 'Future Finance Expo', 'Sustainable Green Expo'],
    Seminar: ['Intro to Digital Painting', 'Effective Growth Marketing', 'Financial Freedom Workshop', 'Zen Mindfulness Masterclass'],
    Concert: ['Indie Rock Fest', 'Classical Symphony Stars', 'Acoustic Campfire Live', 'Deep House Rooftop Rave'],
    Social: ['Champagne Social mixer', 'Summer Neighborhood BBQ', 'Midnight Masquerade', 'High Tea Networking Parlour'],
    Business: ['Venture Capital Pitch Day', 'Corporate Strategy Align', 'Inter-Dept Hackathon', 'Q2 Success Kickoff']
  };

  for (let idx = 0; idx < 47; idx++) {
    // Generate a random date between June 15, 2026 -60 days and +90 days
    const dayOffset = Math.floor(Math.random() * 150) - 60;
    const dateObj = new Date(baseDate);
    dateObj.setDate(dateObj.getDate() + dayOffset);
    const dateString = dateObj.toISOString().split('T')[0];

    // Determine status based on relative position to June 15, 2026
    let status: EventStatus = 'Upcoming';
    if (dayOffset < 0) {
      status = Math.random() > 0.08 ? 'Completed' : 'Cancelled';
    } else if (dayOffset === 0) {
      status = 'Ongoing';
    }

    const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const titles = CATEGORY_WORDS[cat];
    const baseTitle = titles[Math.floor(Math.random() * titles.length)];
    const title = `${baseTitle} #${100 + idx}`;
    
    events.push({
      id: `e-${idx + 6}`, // offsets highlights
      title,
      description: `A meticulously planned ${cat.toLowerCase()} bringing people together in an atmosphere of warmth, rhythm, and interactive sharing. Expect customized decorations, structured itineraries, and great energy.`,
      date: dateString,
      time: `${String(10 + Math.floor(Math.random() * 10)).padStart(2, '0')}:00`,
      venue: VENUES[Math.floor(Math.random() * VENUES.length)],
      image: EVENT_PICTURES[cat][Math.floor(Math.random() * EVENT_PICTURES[cat].length)],
      organizer: ORG_NAMES[Math.floor(Math.random() * ORG_NAMES.length)],
      category: cat,
      budget: Math.floor(Math.random() * 90 + 10) * 1000,
      guestLimit: Math.floor(Math.random() * 8 + 1) * 50,
      status
    });
  }

  // Generate 120 Guests distributed primarily among the first 10 events
  const guestFirstNames = ['Emily', 'Noel', 'Tyler', 'Jessica', 'Amanda', 'Alex', 'David', 'Ryan', 'Justin', 'Sarah', 'Kelsey', 'Chloe', 'Brandon', 'Tiffany', 'Jacob', 'Oliver', 'Amelia', 'Sofia', 'Jackson', 'Lucas'];
  const guestLastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson'];

  let guestCount = 0;
  // Make sure at least 25 guests are in Event 1, 25 in Event 2, and others are spread
  for (let eventIdx = 0; eventIdx < 15; eventIdx++) {
    const e = events[eventIdx];
    const isHighlight = eventIdx < 3;
    const countForThisEvent = isHighlight ? 25 : 5; // guarantee 25 in highlight, 5 in others to easily hit 100+
    
    for (let g = 0; g < countForThisEvent; g++) {
      const fn = guestFirstNames[Math.floor(Math.random() * guestFirstNames.length)];
      const ln = guestLastNames[Math.floor(Math.random() * guestLastNames.length)];
      const fullname = `${fn} ${ln}`;
      
      const rsvpRoll = Math.random();
      let rsvp: RSVPStatus = 'Pending';
      if (e.status === 'Completed') {
        rsvp = 'Attending';
      } else {
        rsvp = rsvpRoll > 0.5 ? 'Attending' : rsvpRoll > 0.2 ? 'Pending' : 'Declined';
      }

      guests.push({
        id: `g-${guestCount++}`,
        eventId: e.id,
        name: fullname,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
        phone: `+1 (555) 01${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}`,
        rsvp,
        notes: Math.random() > 0.70 ? 'Dietary request: vegetarian' : undefined
      });
    }
  }

  // Ensure overall attendee guest limit reaches exactly 110+ guests
  while (guests.length < 115) {
    const e = events[Math.floor(Math.random() * 8)];
    const fn = guestFirstNames[Math.floor(Math.random() * guestFirstNames.length)];
    const ln = guestLastNames[Math.floor(Math.random() * guestLastNames.length)];
    const fullname = `${fn} ${ln}`;
    guests.push({
      id: `g-${guestCount++}`,
      eventId: e.id,
      name: fullname,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
      phone: `+1 (555) 01${Math.floor(Math.random() * 90 + 10)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      rsvp: Math.random() > 0.4 ? 'Attending' : 'Pending',
      notes: undefined
    });
  }

  // Generate Expenses (assigned to Events to track budgets, focusing on highlight events)
  const expCategories: ExpenseCategory[] = ['Venue', 'Catering', 'Decorations', 'Marketing', 'Entertainment', 'Miscellaneous'];
  const expNames: Record<ExpenseCategory, string[]> = {
    Venue: ['Hall Deposit', 'Staff Insurance', 'Stage setup'],
    Catering: ['Welcome Toast champagne', 'Five-course Dinner service', 'Dessert and Coffee bar'],
    Decorations: ['Fresh Rose Florals', 'Ambient Uplighting', 'Table drapery and liners'],
    Marketing: ['Social Ads campaign', 'Invitation Prints', 'Custom signage design'],
    Entertainment: ['Live String Quartet', 'Main Stage DJ set', 'Creative Photobooth kit'],
    Miscellaneous: ['Local sound system hire', 'Gift favor boxes', 'Permit filings']
  };

  let expenseCount = 0;
  events.slice(0, 15).forEach((e) => {
    // Generate 3-5 expenses per event
    const expCount = 3 + Math.floor(Math.random() * 3);
    const budgetPct = e.budget;
    let runningExpense = 0;

    for (let k = 0; k < expCount; k++) {
      const cat = expCategories[k % expCategories.length];
      const names = expNames[cat];
      const name = names[Math.floor(Math.random() * names.length)];
      
      // Calculate realistic cost
      const estimatedCost = Math.floor((budgetPct * (0.10 + Math.random() * 0.15)) / 100) * 100;
      
      expenses.push({
        id: `exp-${expenseCount++}`,
        eventId: e.id,
        category: cat,
        name,
        amount: estimatedCost
      });
      runningExpense += estimatedCost;
    }
  });

  // Generate Tasks
  const taskTitles = [
    'Confirm final headcount with caterers',
    'Review stage soundproofing and monitor mixes',
    'Set up signage inside Hilton grand foyer',
    'Distribute customized digital QR badges',
    'Settle floral arrangement balance',
    'Prepare opening slides and panel notes',
    'Deliver safety protocols briefing',
    'Send follow-up survey feedback forms',
    'Finalize seating chart matrix',
    'Review photo shot list checklist'
  ];

  let taskCount = 0;
  events.slice(0, 10).forEach((e) => {
    // 4 tasks for each event
    for (let t = 0; t < 4; t++) {
      const title = taskTitles[(t + parseInt(e.id.split('-')[1] || '0')) % taskTitles.length];
      let status: TaskStatus = 'Pending';
      if (e.status === 'Completed') {
        status = 'Completed';
      } else {
        status = t === 0 ? 'Completed' : t === 1 ? 'In Progress' : 'Pending';
      }
      
      const deadlineDate = new Date(e.date);
      deadlineDate.setDate(deadlineDate.getDate() - (5 + t * 3));
      
      tasks.push({
        id: `t-${taskCount++}`,
        eventId: e.id,
        title,
        deadline: deadlineDate.toISOString().split('T')[0],
        priority: t === 0 ? 'High' : t === 1 ? 'Medium' : 'Low',
        status,
        assignedTo: ORG_NAMES[t % ORG_NAMES.length]
      });
    }
  });

  // Generate Tickets for events
  let ticketCount = 0;
  events.slice(0, 15).forEach((e) => {
    // 2 ticket packages for highlight / conference / concerts
    if (['Conference', 'Concert', 'Seminar'].includes(e.category)) {
      tickets.push({
        id: `tk-${ticketCount++}`,
        eventId: e.id,
        category: 'Early Bird',
        price: e.category === 'Conference' ? 149 : 39,
        quantitySold: Math.floor(e.guestLimit * 0.3),
        maxQuantity: Math.floor(e.guestLimit * 0.3)
      });
      tickets.push({
        id: `tk-${ticketCount++}`,
        eventId: e.id,
        category: 'General Admission',
        price: e.category === 'Conference' ? 299 : 69,
        quantitySold: Math.floor(e.guestLimit * 0.5),
        maxQuantity: Math.floor(e.guestLimit * 0.6)
      });
      tickets.push({
        id: `tk-${ticketCount++}`,
        eventId: e.id,
        category: 'VIP',
        price: e.category === 'Conference' ? 599 : 149,
        quantitySold: Math.floor(e.guestLimit * 0.1),
        maxQuantity: Math.floor(e.guestLimit * 0.1)
      });
    } else {
      // Free or private check-in ticket
      tickets.push({
        id: `tk-${ticketCount++}`,
        eventId: e.id,
        category: 'General Admission',
        price: 0,
        quantitySold: Math.floor(e.guestLimit * 0.6),
        maxQuantity: e.guestLimit
      });
    }
  });

  // Generate Album Gallery matching first 3 highlights
  const weddingPhotos = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80'
  ];
  weddingPhotos.forEach((url, i) => {
    gallery.push({
      id: `gl-1-${i}`,
      eventId: 'e-1', // Wedding
      url,
      type: 'image',
      title: `Elysian vows chapter ${i + 1}`
    });
  });

  const conferencePhotos = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1511578314322-3790c7474d15?auto=format&fit=crop&w=400&q=80'
  ];
  conferencePhotos.forEach((url, i) => {
    gallery.push({
      id: `gl-2-${i}`,
      eventId: 'e-2', // Conference
      url,
      type: 'image',
      title: `Main auditorium track ${i + 1}`
    });
  });

  // Notifications
  notifications.push(
    {
      id: 'n-1',
      type: 'reminder',
      message: 'Reminder: The Creative Minds Design Seminar is live TODAY at 14:00.',
      timestamp: '2026-06-15T12:00:00Z',
      read: false
    },
    {
      id: 'n-2',
      type: 'rsvp',
      message: 'Alex Smith RSVPed "Attending" to Elysian Rose Garden Wedding.',
      timestamp: '2026-06-15T09:30:00Z',
      read: false
    },
    {
      id: 'n-3',
      type: 'budget',
      message: 'Budget Alert: Grand Ballroom Gala expenses are approaching 95% of planned maximum.',
      timestamp: '2026-06-14T17:15:00Z',
      read: true
    },
    {
      id: 'n-4',
      type: 'vendor',
      message: 'Vendor Confirmation: Gourmet Delight Catering marked availability as "Fully Booked".',
      timestamp: '2026-06-14T10:00:00Z',
      read: true
    },
    {
      id: 'n-5',
      type: 'task',
      message: 'Task Alert: "Confirm final headcount with caterers" deadline is in 2 days.',
      timestamp: '2026-06-13T09:00:00Z',
      read: true
    }
  );

  return {
    events,
    guests,
    expenses,
    vendors,
    tasks,
    tickets,
    notifications,
    gallery
  };
}
