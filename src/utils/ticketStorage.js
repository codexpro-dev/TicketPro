const STORAGE_KEY = 'ticketapp_tickets'

export function getTickets() {
  const data = localStorage.getItem(STORAGE_KEY)
  try {
    return data ? JSON.parse(data) : []
  } catch (err) {
    console.error('Error reading tickets:', err)
    return []
  }
}

export function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
}

export function addTicket(ticket) {
  const tickets = getTickets()
  const newTicket = { ...ticket, id: Date.now() }
  const updated = [...tickets, newTicket]
  saveTickets(updated)
  return newTicket
}

export function updateTicket(id, updatedFields) {
  const tickets = getTickets()
  const updated = tickets.map(t =>
    t.id === id ? { ...t, ...updatedFields } : t
  )
  saveTickets(updated)
  return updated
}

export function deleteTicket(id) {
  const tickets = getTickets().filter(t => t.id !== id)
  saveTickets(tickets)
  return tickets
}

export function clearTickets() {
  localStorage.removeItem(STORAGE_KEY)
}
