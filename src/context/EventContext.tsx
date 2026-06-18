import React, { createContext, useContext, useState, useEffect } from 'react';
import { Event, Guest, Expense, Vendor, Task, Ticket, Notification, GalleryItem, EventCategory, EventStatus, RSVPStatus } from '../types';
import { createInitialMockData } from '../data';

interface EventContextType {
  events: Event[];
  guests: Guest[];
  expenses: Expense[];
  vendors: Vendor[];
  tasks: Task[];
  tickets: Ticket[];
  notifications: Notification[];
  gallery: GalleryItem[];
  
  // Actions
  addEvent: (e: Omit<Event, 'id'>) => Event;
  updateEvent: (e: Event) => void;
  deleteEvent: (id: string) => void;
  duplicateEvent: (id: string) => void;
  
  addGuest: (g: Omit<Guest, 'id'>) => void;
  updateGuest: (g: Guest) => void;
  deleteGuest: (id: string) => void;
  importGuests: (eventId: string, newGuests: Omit<Guest, 'id'>[]) => void;
  
  addExpense: (exp: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  
  addVendor: (v: Omit<Vendor, 'id'>) => void;
  updateVendor: (v: Vendor) => void;
  deleteVendor: (id: string) => void;
  
  addTask: (t: Omit<Task, 'id'>) => void;
  updateTask: (t: Task) => void;
  deleteTask: (id: string) => void;
  
  sellTicket: (eventId: string, ticketCategory: string, quantity: number) => boolean;
  addTicketType: (tk: Omit<Ticket, 'id'>) => void;
  
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error('useEvents must be used within an EventProvider');
  return context;
};

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  // Load from LocalStorage or seed Initial Data
  useEffect(() => {
    const storedEvents = localStorage.getItem('ep_events');
    const storedGuests = localStorage.getItem('ep_guests');
    const storedExpenses = localStorage.getItem('ep_expenses');
    const storedVendors = localStorage.getItem('ep_vendors');
    const storedTasks = localStorage.getItem('ep_tasks');
    const storedTickets = localStorage.getItem('ep_tickets');
    const storedNotifications = localStorage.getItem('ep_notifications');
    const storedGallery = localStorage.getItem('ep_gallery');

    if (storedEvents && storedGuests) {
      setEvents(JSON.parse(storedEvents));
      setGuests(JSON.parse(storedGuests));
      setExpenses(JSON.parse(storedExpenses || '[]'));
      setVendors(JSON.parse(storedVendors || '[]'));
      setTasks(JSON.parse(storedTasks || '[]'));
      setTickets(JSON.parse(storedTickets || '[]'));
      setNotifications(JSON.parse(storedNotifications || '[]'));
      setGallery(JSON.parse(storedGallery || '[]'));
    } else {
      const mock = createInitialMockData();
      setEvents(mock.events);
      setGuests(mock.guests);
      setExpenses(mock.expenses);
      setVendors(mock.vendors);
      setTasks(mock.tasks);
      setTickets(mock.tickets);
      setNotifications(mock.notifications);
      setGallery(mock.gallery);
      
      localStorage.setItem('ep_events', JSON.stringify(mock.events));
      localStorage.setItem('ep_guests', JSON.stringify(mock.guests));
      localStorage.setItem('ep_expenses', JSON.stringify(mock.expenses));
      localStorage.setItem('ep_vendors', JSON.stringify(mock.vendors));
      localStorage.setItem('ep_tasks', JSON.stringify(mock.tasks));
      localStorage.setItem('ep_tickets', JSON.stringify(mock.tickets));
      localStorage.setItem('ep_notifications', JSON.stringify(mock.notifications));
      localStorage.setItem('ep_gallery', JSON.stringify(mock.gallery));
    }
  }, []);

  // Save to locale functions helper
  const save = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // --- ACTIONS ---

  const addEvent = (e: Omit<Event, 'id'>) => {
    const newId = `e-${Date.now()}`;
    const newEvent: Event = { ...e, id: newId };
    const updated = [newEvent, ...events];
    setEvents(updated);
    save('ep_events', updated);

    // Auto create default General Ticket
    const defaultTicket: Ticket = {
      id: `tk-${Date.now()}`,
      eventId: newId,
      category: 'General Admission',
      price: 0,
      quantitySold: 0,
      maxQuantity: e.guestLimit
    };
    const updatedTickets = [...tickets, defaultTicket];
    setTickets(updatedTickets);
    save('ep_tickets', updatedTickets);

    addNotification({
      type: 'reminder',
      message: `New event "${newEvent.title}" was successfully planned for ${newEvent.date}.`
    });

    return newEvent;
  };

  const updateEvent = (e: Event) => {
    const updated = events.map((ev) => (ev.id === e.id ? e : ev));
    setEvents(updated);
    save('ep_events', updated);
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((ev) => ev.id !== id);
    setEvents(updated);
    save('ep_events', updated);

    // Cascade deletions
    const filteredGuests = guests.filter((g) => g.eventId !== id);
    setGuests(filteredGuests);
    save('ep_guests', filteredGuests);

    const filteredExpenses = expenses.filter((ex) => ex.eventId !== id);
    setExpenses(filteredExpenses);
    save('ep_expenses', filteredExpenses);

    const filteredTasks = tasks.filter((t) => t.eventId !== id);
    setTasks(filteredTasks);
    save('ep_tasks', filteredTasks);
  };

  const duplicateEvent = (id: string) => {
    const target = events.find((ev) => ev.id === id);
    if (!target) return;
    const duplicatedEvent: Event = {
      ...target,
      id: `e-${Date.now()}`,
      title: `${target.title} (Duplicate)`,
      date: new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0], // push 14 days out
      status: 'Upcoming'
    };
    const updated = [duplicatedEvent, ...events];
    setEvents(updated);
    save('ep_events', updated);

    // Copy tickets
    const originTickets = tickets.filter((tk) => tk.eventId === id);
    const newTickets = originTickets.map((tk) => ({
      ...tk,
      id: `tk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      eventId: duplicatedEvent.id,
      quantitySold: 0
    }));
    const updatedTickets = [...tickets, ...newTickets];
    setTickets(updatedTickets);
    save('ep_tickets', updatedTickets);

    addNotification({
      type: 'reminder',
      message: `Duplicated event from "${target.title}" into workspace.`
    });
  };

  const addGuest = (g: Omit<Guest, 'id'>) => {
    const newGuest: Guest = { ...g, id: `g-${Date.now()}` };
    const updated = [...guests, newGuest];
    setGuests(updated);
    save('ep_guests', updated);

    // Notify info
    const ev = events.find((e) => e.id === g.eventId);
    addNotification({
      type: 'rsvp',
      message: `${newGuest.name} rsvped as "${newGuest.rsvp}" for event "${ev?.title || 'Unknown event'}".`
    });
  };

  const updateGuest = (g: Guest) => {
    const updated = guests.map((gu) => (gu.id === g.id ? g : gu));
    setGuests(updated);
    save('ep_guests', updated);
  };

  const deleteGuest = (id: string) => {
    const updated = guests.filter((g) => g.id !== id);
    setGuests(updated);
    save('ep_guests', updated);
  };

  const importGuests = (eventId: string, newGuests: Omit<Guest, 'id'>[]) => {
    const parsedGuests: Guest[] = newGuests.map((ng, index) => ({
      ...ng,
      id: `g-${Date.now()}-${index}`,
      eventId
    }));
    const updated = [...guests, ...parsedGuests];
    setGuests(updated);
    save('ep_guests', updated);

    addNotification({
      type: 'rsvp',
      message: `Successfully batch imported ${newGuests.length} guests via system CSV sheet.`
    });
  };

  const addExpense = (exp: Omit<Expense, 'id'>) => {
    const newExpense: Expense = { ...exp, id: `exp-${Date.now()}` };
    const updated = [...expenses, newExpense];
    setExpenses(updated);
    save('ep_expenses', updated);

    // Budget overdraw trigger warning check
    const ev = events.find((e) => e.id === exp.eventId);
    if (ev) {
      const totalBudget = ev.budget;
      const allEvExpenses = updated.filter((ex) => ex.eventId === exp.eventId).reduce((sum, item) => sum + item.amount, 0);
      if (allEvExpenses > totalBudget) {
        addNotification({
          type: 'budget',
          message: `🚨 BUDGET EXCEEDED: Event "${ev.title}" spent $${allEvExpenses.toLocaleString()} exceeding your allocated $${totalBudget.toLocaleString()} limit!`
        });
      }
    }
  };

  const deleteExpense = (id: string) => {
    const updated = expenses.filter((ex) => ex.id !== id);
    setExpenses(updated);
    save('ep_expenses', updated);
  };

  const addVendor = (v: Omit<Vendor, 'id'>) => {
    const newVendor: Vendor = { ...v, id: `v-${Date.now()}` };
    const updated = [...vendors, newVendor];
    setVendors(updated);
    save('ep_vendors', updated);

    addNotification({
      type: 'vendor',
      message: `New industry vendor added: ${newVendor.name} (${newVendor.category})`
    });
  };

  const updateVendor = (v: Vendor) => {
    const updated = vendors.map((ven) => (ven.id === v.id ? v : ven));
    setVendors(updated);
    save('ep_vendors', updated);
  };

  const deleteVendor = (id: string) => {
    const updated = vendors.filter((v) => v.id !== id);
    setVendors(updated);
    save('ep_vendors', updated);
  };

  const addTask = (t: Omit<Task, 'id'>) => {
    const newTask: Task = { ...t, id: `t-${Date.now()}` };
    const updated = [...tasks, newTask];
    setTasks(updated);
    save('ep_tasks', updated);
  };

  const updateTask = (t: Task) => {
    const updated = tasks.map((tk) => (tk.id === t.id ? t : tk));
    setTasks(updated);
    save('ep_tasks', updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    save('ep_tasks', updated);
  };

  const sellTicket = (eventId: string, category: string, quantity: number) => {
    let success = false;
    const updated = tickets.map((t) => {
      if (t.eventId === eventId && t.category === category) {
        if (t.quantitySold + quantity <= t.maxQuantity) {
          success = true;
          return { ...t, quantitySold: t.quantitySold + quantity };
        }
      }
      return t;
    });

    if (success) {
      setTickets(updated);
      save('ep_tickets', updated);
      
      const ev = events.find((e) => e.id === eventId);
      addNotification({
        type: 'rsvp',
        message: `Processed sale of ${quantity}x "${category}" ticket tier for "${ev?.title}".`
      });
    }
    return success;
  };

  const addTicketType = (tk: Omit<Ticket, 'id'>) => {
    const newTicket: Ticket = { ...tk, id: `tk-${Date.now()}` };
    const updated = [...tickets, newTicket];
    setTickets(updated);
    save('ep_tickets', updated);
  };

  const addNotification = (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...n,
      id: `n-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    const updated = [newNotification, ...notifications].slice(0, 50); // cap at 50 to keep storage clean
    setNotifications(updated);
    save('ep_notifications', updated);
  };

  const markNotificationAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(updated);
    save('ep_notifications', updated);
  };

  const clearNotifications = () => {
    setNotifications([]);
    save('ep_notifications', []);
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = { ...item, id: `gl-${Date.now()}` };
    const updated = [...gallery, newItem];
    setGallery(updated);
    save('ep_gallery', updated);
  };

  const deleteGalleryItem = (id: string) => {
    const updated = gallery.filter((g) => g.id !== id);
    setGallery(updated);
    save('ep_gallery', updated);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        guests,
        expenses,
        vendors,
        tasks,
        tickets,
        notifications,
        gallery,
        addEvent,
        updateEvent,
        deleteEvent,
        duplicateEvent,
        addGuest,
        updateGuest,
        deleteGuest,
        importGuests,
        addExpense,
        deleteExpense,
        addVendor,
        updateVendor,
        deleteVendor,
        addTask,
        updateTask,
        deleteTask,
        sellTicket,
        addTicketType,
        addNotification,
        markNotificationAsRead,
        clearNotifications,
        addGalleryItem,
        deleteGalleryItem
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
