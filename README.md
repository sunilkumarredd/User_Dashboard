
# User Management Dashboard

A simple **React CRUD Application** with a JSON backend for user management.  
It allows creating, reading, updating, and deleting users with a clean dashboard interface.

---

## Features

- **React Frontend** with modern, responsive design
- **CRUD Operations**: Create, Read, Update, Delete users
- **User Authentication**: Simple login & register (using JSON)
- **Search Functionality** for users
- Responsive layout for mobile and desktop
- Professional color theme with muted purples and soft browns

---

## Project Structure

react-project5/
│
├─ backend/
│ ├─ users.json # Stores all user data
│ └─ register.json # Stores registered user credentials
│
├─ src/
│ ├─ crudfiles/ # Components (Navbar, User Cards, etc.)
│ └─ global.css # Global styles
│
├─ package.json # Project dependencies
└─ vite.config.js # Vite config for React



---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/codebybille-2003/UserMgmtDashboard.git
cd UserMgmtDashboard
Install dependencies:

bash
Copy code
npm install
Running the Project
Step 1: Start JSON Backend Servers

bash
Copy code
npx json-server --watch backend/users.json --port 4000
npx json-server --watch backend/register.json --port 5000
Step 2: Start React Frontend

bash
Copy code
npm run dev
Open your browser at the URL shown in the terminal (usually http://localhost:5173).

Usage
Register/Login using the buttons on the navbar.

Add Users using the "Create User" option in the sidebar.

View All Users in the dashboard.

Edit/Delete Users directly from the user cards or table.

Search Users using the search bar.

Technologies Used
Frontend: React, HTML, CSS

Backend: JSON (using json-server)

Routing: React Router DOM

HTTP Requests: Axios

Notes
Make sure the JSON servers are running first before using the frontend.

Changes are saved in the JSON files (users.json and register.json).



---







