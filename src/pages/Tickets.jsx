import React, { useEffect, useState } from "react";
import { getTickets } from "../../src/utils/ticketStorage";
import "../index.css";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);

  const dummyTickets = [
    {
      id: "T-001",
      eventName: "Music Fiesta 2025",
      date: "2025-12-14, 4:00 PM",
      venue: "Mascur Arena, CA",
      type: "General Admission",
      status: "open",
    },
    {
      id: "T-002",
      eventName: "Tech Innovators Summit",
      date: "2025-11-02, 9:00 AM",
      venue: "TechVille Conference Hall, NY",
      type: "VIP",
      status: "in_progress",
    },
    {
      id: "T-003",
      eventName: "Culinary Expo 2025",
      date: "2025-10-28, 1:00 PM",
      venue: "Civic Center, SF",
      type: "Regular",
      status: "closed",
    },
  ];

  useEffect(() => {
    const stored = getTickets();
    setTickets([...dummyTickets, ...stored]);
  }, []);

  return (
    <section className="tickets-page">
      <div className="tickets-header">
        <h2>🎟 Available Tickets</h2>
        <p>Browse and get your event tickets below</p>
      </div>

      <div className="tickets-grid">
        {tickets.length === 0 ? (
          <p className="empty">No tickets available right now.</p>
        ) : (
          tickets.map((t) => (
            <div className="ticket-card compact" key={t.id}>
              <div className="ticket-info">
                <h3>{t.eventName}</h3>
                <ul className="ticket-meta">
                  <li><strong>Date & Time:</strong> {t.date}</li>
                  <li><strong>Venue:</strong> {t.venue}</li>
                  <li><strong>Ticket Type:</strong> {t.type}</li>
                  <li><strong>Status:</strong> {t.status}</li>
                </ul>
              </div>
              <div className="ticket-actions">
                <button className="btn-small">View Details</button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
