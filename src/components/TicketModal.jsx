import React, { useState, useEffect } from "react";

export default function TicketModal({ onClose, onSave, initialData }) {
  const [form, setForm] = useState({
    eventName: "",
    dateTime: "",
    venue: "",
    ticketType: "",
    status: "open",
    ticketNumber: "",
    seat: "",
    attendee: "",
    bookingRef: "",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content small">
        <h2>{initialData ? "Edit Ticket" : "Create Ticket"}</h2>
        <form onSubmit={handleSubmit} className="ticket-form">
          {Object.keys(form).map((key) => (
            <label key={key}>
              {key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
              <input
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                required
              />
            </label>
          ))}

          <div className="modal-actions">
            <button type="submit" className="btn">
              {initialData ? "Update" : "Create"}
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
