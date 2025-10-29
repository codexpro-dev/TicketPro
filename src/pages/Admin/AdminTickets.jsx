import React, { useState } from "react"
import "../../index.css"
import { toast } from "react-hot-toast"
import { v4 as uuidv4 } from "uuid";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([
    {
      id: uuidv4(),
      title: "Tech Conference 2025",
      date: "2025-12-14T16:00",
      venue: "Mascur Arena, CA",
      seat: "Section B, Row 5, Seat 14",
      type: "VIP",
      status: "open",
    },
    {
      id: uuidv4(),
      title: "Music Festival",
      date: "2025-09-08T18:00",
      venue: "Sunset Grounds, TX",
      seat: "Section A, Row 2, Seat 12",
      type: "General Admission",
      status: "in_progress",
    },
    {
      id: uuidv4(),
      title: "Startup Meetup",
      date: "2025-11-03T10:30",
      venue: "Innovation Hub, NY",
      seat: "Row 3, Seat 5",
      type: "Early Bird",
      status: "closed",
    },
  ]);

  const [editingTicket, setEditingTicket] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({
    title: "",
    date: "",
    venue: "",
    seat: "",
    type: "",
    status: "open",
  });

  function showToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleCreate() {
    setForm({
      title: "",
      date: "",
      venue: "",
      seat: "",
      type: "",
      status: "open",
    });
    setEditingTicket(null);
    setShowModal(true);
  }

  function handleEdit(ticket) {
    setForm(ticket);
    setEditingTicket(ticket);
    setShowModal(true);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setTickets((prev) => prev.filter((t) => t.id !== id));
      showToast("Ticket deleted.", "info");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.date.trim() || !form.venue.trim()) {
      showToast("Title, Date & Venue are required.", "error");
      return;
    }

    if (editingTicket) {
      setTickets((prev) =>
        prev.map((t) => (t.id === editingTicket.id ? { ...form } : t))
      );
      showToast("Ticket updated successfully.");
    } else {
      setTickets((prev) => [...prev, { ...form, id: uuidv4() }]);
      showToast("Ticket created successfully.");
    }

    setShowModal(false);
  }

  return (
    <main className="admin-tickets container">
      <header className="admin-header">
        <h2>🎟️ Manage Tickets</h2>
        <button onClick={handleCreate} className="btn">
          + Create Ticket
        </button>
      </header>

      <section className="tickets-grid admin">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="ticket-card compact admin">
            <div className="ticket-info">
              <h3>{ticket.title}</h3>
              <ul className="ticket-meta">
                <li>
                  <strong>Date:</strong>{" "}
                  {new Date(ticket.date).toLocaleString()}
                </li>
                <li>
                  <strong>Venue:</strong> {ticket.venue}
                </li>
                <li>
                  <strong>Type:</strong> {ticket.type || "General"}
                </li>
                <li>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`status ${ticket.status}`}
                    style={{
                      color:
                        ticket.status === "open"
                          ? "var(--green, #00ffae)"
                          : ticket.status === "in_progress"
                          ? "var(--amber, #ffb300)"
                          : "#999",
                    }}
                  >
                    {ticket.status}
                  </span>
                </li>
              </ul>
            </div>

            <div className="ticket-actions">
              <button
                className="btn-small btn-outline"
                onClick={() => handleEdit(ticket)}
              >
                Edit
              </button>
              <button
                className="btn-small btn-danger"
                onClick={() => handleDelete(ticket.id)}
              >
                Delete
              </button>
              <button className="btn-small btn push" disabled>
                Push to User
              </button>
            </div>
          </div>
        ))}

        {tickets.length === 0 && (
          <p className="empty">No tickets available. Create one above.</p>
        )}
      </section>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content small"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{editingTicket ? "Edit Ticket" : "Create Ticket"}</h3>
            <form onSubmit={handleSubmit} className="ticket-form">
              <label>
                Title
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Date & Time
                <input
                  type="datetime-local"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Venue
                <input
                  type="text"
                  name="venue"
                  value={form.venue}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Seat
                <input
                  type="text"
                  name="seat"
                  value={form.seat}
                  onChange={handleChange}
                />
              </label>
              <label>
                Ticket Type
                <input
                  type="text"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                />
              </label>
              <label>
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </label>

              <div className="modal-actions">
                
                <button type="submit" className="btn">
                  {editingTicket ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast ${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </main>
  );
}