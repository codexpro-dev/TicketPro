import React, { useState } from "react";

export default function CreateTicketModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    eventDate: "",
  });
  const [errors, setErrors] = useState({});

  function computeStatus(dateStr) {
    const eventDate = new Date(dateStr);
    const now = new Date();
    const diff = eventDate - now;

    if (diff > 24 * 60 * 60 * 1000) return "open";
    if (diff > 0) return "in_progress";
    return "closed";
  }

  function validate() {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (!form.eventDate) newErrors.eventDate = "Event date is required.";
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const newTicket = {
      id: Date.now(),
      ...form,
      status: computeStatus(form.eventDate),
    };

    onCreate(newTicket);
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <header className="modal-header">
          <h2>Create Ticket</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </header>

        <form onSubmit={handleSubmit} className="create-ticket-form">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
            />
            {errors.title && <p className="error">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Event Date *</label>
            <input
              type="date"
              name="eventDate"
              value={form.eventDate}
              onChange={handleChange}
            />
            {errors.eventDate && <p className="error">{errors.eventDate}</p>}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn">
              Save Ticket
            </button>
            
          </div>
        </form>
      </div>
    </div>
  );
}
