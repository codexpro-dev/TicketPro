import React, { useState, useEffect } from "react";
import TicketDetails from "./TicketDetails";

export default function TicketsList() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tickets"));
    if (saved && saved.length > 0) {
      setTickets(saved);
    } else {
      const generated = generateMockTickets();
      setTickets(generated);
      localStorage.setItem("tickets", JSON.stringify(generated));
    }
  }, []);

  function generateMockTickets() {
    const events = [
      {
        title: "Tech Innovators Conference 2025",
        description:
          "A 2-day event exploring future tech innovations and AI trends.",
        date: "2025-11-10T10:00",
        venue: "Expo Center, San Francisco, CA",
        type: "VIP",
        organizer: "TechVision Co.",
      },
      {
        title: "Music Fest 2025",
        description:
          "Outdoor music festival featuring top local and international artists.",
        date: "2025-12-15T18:00",
        venue: "City Park Arena, Los Angeles, CA",
        type: "General Admission",
        organizer: "Harmony Events Group",
      },
      {
        title: "Startup Pitch Night",
        description:
          "Networking and live pitches from emerging startups across industries.",
        date: "2025-10-30T19:00",
        venue: "Innovation Hub, New York City, NY",
        type: "Early Bird",
        organizer: "LaunchLab Inc.",
      },
    ];

    return events.map((e, index) => ({
      id: index + 1,
      ...e,
      status: computeStatus(e.date),
      ticketNumber: `TP-${Math.floor(Math.random() * 100000)}`,
      attendee: "John Doe",
      terms: "No refunds. Entry requires valid ID. Event is rain or shine.",
      contact: "support@ticketpro.com",
      seat: "Section A, Row 4, Seat 12",
    }));
  }

  function computeStatus(dateStr) {
    const eventDate = new Date(dateStr);
    const now = new Date();
    const diff = eventDate - now;

    if (diff > 24 * 60 * 60 * 1000) return "open";
    if (diff > 0) return "in_progress";
    return "closed";
  }

  return (
    <main className="tickets-container">
      <header className="tickets-header">
        <h1>🎫 Available Tickets</h1>
      </header>

      <section className="tickets-list">
        {tickets.map((ticket) => (
          <div key={ticket.id} className={`ticket-card ${ticket.status}`}>
            <div className="ticket-header">
              <h3>{ticket.title}</h3>
              <span className={`status ${ticket.status}`}>
                {ticket.status.replace("_", " ")}
              </span>
            </div>

            <p className="ticket-desc">{ticket.description}</p>
            <p className="ticket-date">
              📅 {new Date(ticket.date).toLocaleString()}
            </p>

            <div className="actions">
              <button
                onClick={() => setSelectedTicket(ticket)}
                className="btn"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>

      {selectedTicket && (
        <TicketDetails
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </main>
  );
}
