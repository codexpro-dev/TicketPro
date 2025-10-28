## 🎫 TicketPro: Smart Ticket Management

[![Netlify Status](https://img.shields.io/badge/deployed-on-Netlify-brightgreen)](https://ogaticket.netlify.app/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-View%20App-blue)](https://ogaticket.netlify.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-darkgray)](https://github.com/codexpro-dev/TicketPro.git)

**TicketPro** is a modern, responsive **web application** designed for streamlined **event and support ticket management**. It features a multi-role user system with secure authentication, providing a powerful dashboard for quick insights and a complete **CRUD-based ticket management** system. Administrators maintain full control over all tickets, while standard users can efficiently track and manage their own submissions.

---
## ✨ Features

* **Landing Page:** Engaging hero section with a modern, dark aesthetic, wavy SVG, decorative elements, and clear Calls-to-Action (**CTA**).
* **Secure Authentication:** User **Signup/Login** with robust form validation, immediate error messages, and professional toast notifications.
* **Intuitive Dashboard:** A central hub providing an instant overview of ticket statistics (Total, **Open**, **In Progress**, **Closed**).
* **Full Ticket Management (CRUD):** Complete functionality to **Create, Read, Update, and Delete** tickets.
* **Role-Based Access Control (RBAC):** Protected routes ensuring access to features, like the **Admin Panel**, is strictly based on the user's role.
* **Responsive Design:** Optimized layout for seamless viewing and interaction across **mobile, tablet, and desktop** devices.
* **Toast Notifications:** Non-intrusive feedback for successful actions and validation errors using `react-hot-toast`.

---
## 💻 Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React** | Core library for building the user interface. |
| **Routing** | **React Router** | Managing application navigation and protected routes. |
| **State** | **React Hooks** (`useState`, `useEffect`) | Local state and lifecycle management. |
| **Data/Backend** | `localStorage` | Mock storage for user and ticket data persistence. |
| **Notifications** | `react-hot-toast` | Providing user feedback for actions and errors. |
| **Styling** | **CSS** | Modern layout implementation using grids and responsive design principles. |

---
## 🚀 Live Demo

Experience the application and its features:

[**https://ogaticket.netlify.app/**](https://ogaticket.netlify.app/)

### Test Credentials

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@ticketpro.io` | `admin123` | Full control over all tickets (`/admin/tickets`). |
| **Demo User** | `demo@ticketpro.io` | `demo123` | Track and manage personal tickets. |

---
## ⚙️ Installation & Setup

To run TicketPro locally, follow these simple steps:

 Clone the Repository:
```Bash
### 1. Install Dependencies
git clone [https://github.com/codexpro-dev/TicketPro.git](https://github.com/codexpro-dev/TicketPro.git)
cd TicketPro

### 2. Run the Development Server
npm run dev

### 3. Access the Application 
Open your web browser and navigate to: 'http://localhost:5173'
