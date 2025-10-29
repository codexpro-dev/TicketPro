import React from "react";

export default function TicketDetails({ ticket, onClose }) {
  return (
    <div className="ticket-modal-overlay" onClick={onClose}>
      <div
        className="ticket-modal"
        onClick={(e) => e.stopPropagation()} 
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="ticket-full">
          <h2>{ticket.title}</h2>
          <p className="ticket-organizer">
            Organized by <strong>{ticket.organizer}</strong>
          </p>

          <div className="ticket-details-wrapper">
            <div className="ticket-info">
              <p>
                <strong>Date & Time:</strong>{" "}
                {new Date(ticket.date).toLocaleString()}
              </p>
              <p>
                <strong>Venue:</strong> {ticket.venue || "Mascur Arena, CA"}
              </p>
              <p>
                <strong>Ticket Type:</strong> {ticket.type || "General Admission"}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status ${ticket.status}`}>
                  {ticket.status.replace("_", " ")}
                </span>
              </p>
              <p>
                <strong>Ticket Number:</strong>{" "}
                {ticket.ticketNumber || "TP-1142-92"}
              </p>
              <p>
                <strong>Seat:</strong> {ticket.seat || "Section B, Row 5, Seat 14"}
              </p>
              <p>
                <strong>Attendee:</strong> {ticket.attendee || "John Doe"}
              </p>
              <p>
                <strong>Booking Ref:</strong>{" "}
                {ticket.bookingRef || "ORD-98FA71C2"}
              </p>
            </div>

            <div className="ticket-qr">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${
                  ticket.ticketNumber || "TP-1142-92"
                }`}
                alt="QR Code"
              />
              <p className="scan-note">Scan for entry verification</p>
            </div>
          </div>

          <div className="ticket-extra">
            <h4>Terms & Conditions</h4>
            <p>
              This ticket admits one individual only. Valid ID matching the
              attendee name is required for entry. Tickets are non-refundable
              and non-transferable. The organizer reserves the right to deny
              entry to intoxicated or disorderly persons. Event is rain or
              shine.
            </p>

            <p>
              For inquiries, contact:{" "}
              <a href="mailto:support@ticketpro.com">support@ticketpro.com</a>
            </p>

            <p className="thankyou-note">
              Thank you for choosing <strong>TicketPro</strong> — your trusted
              event partner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
