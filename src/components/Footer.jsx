import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo" style={{ textAlign: 'center', padding: '2rem 0' }}>
      <div className="container">
        <p>© {new Date().getFullYear()} TicketWave. All rights reserved.</p>
      </div>
    </footer>
  )
}
