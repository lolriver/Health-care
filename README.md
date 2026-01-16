# Jarurat Care - Healthcare Support Platform 🏥

> A fully functional frontend prototype connecting patients with healthcare volunteers.

**Jarurat Care** is a digital platform designed to bridge the gap between patients in immediate need and volunteers willing to provide medical, emotional, or logistic support. This prototype helps NGOs manage healthcare requests efficiently through a centralized digital system.

---

## 🌟 Key Features

### 1. Unified Support Portal
- **Role-Based Dynamic Form**: Intuitive registration for both **Patients** (seeking help) and **Volunteers** (offering help).
- **Smart Fields**: 
  - *Patients*: Location, Urgency Level, Medical Category.
  - *Volunteers*: Availability (Weekends/Weekdays), Skills (Doctor/Nurse/Driver).

### 2. Admin Dashboard (Staff Only)
- **Secure Access**: Protected area for NGO staff to view and manage incoming requests.
- **Request Management**: Real-time table view to track status (`New` -> `In Progress` -> `Resolved`).
- **Analytics**: At-a-glance counters for pending and resolved cases.

### 3. AI & Automation Concepts
- **AI Chatbot**: A seemingly intelligent assistant answering FAQs about the service.
- **Auto-Response**: Instant simulated confirmation with an "AI Summary" of the user's request details.

### 4. Robust Tech Foundations
- **Persistent Data**: Uses `localStorage` to simulate a real database. Your data survives page refreshes!
- **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop.
- **Fast Performance**: Built with Vite + React for near-instant load times.

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js installed (v16 or higher)

### Steps
1. **Clone the repository** (or unzip the folder):
   ```bash
   cd jarurat-care
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the Application**:
   - **User Portal**: [http://localhost:5173](http://localhost:5173)
   - **Admin Dashboard**: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## 🔐 Credentials

To test the **Admin Dashboard**, use the following PIN:

| Role | Link | PIN |
|------|------|-----|
| **Admin** | `/admin` | **1234** |

---

## 🛠 Tech Stack

- **Frontend Framework**: React.js (Vite)
- **Styling**: Pure CSS (Variables + Flexbox/Grid) with Lucide React Icons.
- **Routing**: React Router DOM (v6).
- **State Management**: React `useState` + `localStorage` (Mock API).

---

## 📸 Project Structure

```
src/
├── components/      # Reusable UI Blocks (Header, Hero, Forms)
├── services/        # MockApi (Data Simulation)
├── pages/           # Full Page Views (Admin Dashboard, Login)
├── App.jsx          # Main Routing Logic
└── index.css        # Global Healthcare Theme
```

---

*Created for Healthcare Internship Assignment.*
