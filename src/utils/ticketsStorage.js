const STORAGE_KEY = "ticketapp_tickets";

export function getTickets() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

export function addTicket(ticket) {
  const tickets = getTickets();
  const newTicket = {
    ...ticket,
    id: ticket.id || `tk_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  tickets.push(newTicket);
  saveTickets(tickets);
  return newTicket;
}

export function updateTicket(id, updatedData) {
  const tickets = getTickets();
  const index = tickets.findIndex((t) => t.id === id);
  if (index === -1) return null;

  tickets[index] = { ...tickets[index], ...updatedData, updatedAt: new Date().toISOString() };
  saveTickets(tickets);
  return tickets[index];
}

export function deleteTicket(id) {
  const tickets = getTickets().filter((t) => t.id !== id);
  saveTickets(tickets);
}

export function getTicketById(id) {
  return getTickets().find((t) => t.id === id);
}

export function seedTickets() {
  const existing = getTickets();
  if (existing.length > 0) return;

  const demoTickets = [
    {
      id: "tk_1001",
      title: "Music Fiesta 2025",
      venue: "Mascur Arena, CA",
      date: "2025-11-15",
      time: "19:00",
      type: "VIP",
      seat: "A42",
      price: 120,
      status: "open",
    },
    {
      id: "tk_1002",
      title: "Tech Expo 2025",
      venue: "Downtown Conference Hall, NY",
      date: "2025-12-05",
      time: "09:00",
      type: "General Admission",
      seat: "N/A",
      price: 60,
      status: "in_progress",
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(demoTickets));
}
