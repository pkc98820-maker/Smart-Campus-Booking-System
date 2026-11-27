# Smart Campus Resource & Lab Booking Management System

A web-based platform designed to simplify the management and booking of campus resources, laboratories, and facilities. The system allows users to view resources, manage bookings, and handle booking requests through a centralized dashboard.

## 1. Project Overview

The **Smart Campus Resource & Lab Booking Management System** is a DBMS-based web application developed to make campus resource management easier, faster, and more organized.

It provides a centralized platform for managing campus resources, booking records, users, and booking approvals.

## 2. Problem Statement

In many educational institutions, managing laboratories, classrooms, and other campus resources manually can be time-consuming and inefficient.

Manual booking processes may lead to:
- Double booking of resources.
- Difficulty tracking booking requests.
- Time-consuming approval processes.
- Poor record management.
- Lack of centralized information.

This project aims to solve these problems through a computerized booking management system.

## 3. Project Objectives

- Provide a centralized resource booking platform.
- Simplify booking management.
- Allow administrators to approve or reject booking requests.
- Maintain organized records of resources and users.
- Reduce manual work and booking conflicts.
- Provide a simple and user-friendly interface.

## 4. Key Features

- **Dashboard:** Displays booking statistics and system information.
- **Booking Management:** View and search booking records.
- **Booking Approval:** Approve or reject pending booking requests.
- **Resource Management:** View available campus resources.
- **User Management:** View registered users.
- **Database Integration:** Stores and manages records using MySQL.
- **REST API:** Connects the frontend with the backend.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React.js (Vite) | Frontend development |
| HTML | Page structure |
| CSS | Styling and layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MySQL | Relational database |
| Git & GitHub | Version control |

## 6. System Architecture

The project follows a three-layer architecture:

1. **Frontend Layer:** React-based user interface.
2. **Backend Layer:** Node.js and Express.js handle API requests and application logic.
3. **Database Layer:** MySQL stores users, resources, bookings, and related records.

## 7. Database Management

The project uses MySQL as its relational database management system.

**Database Name:** `smart_campus_db`

The database includes tables for managing:
- Users
- Departments
- Locations
- Resource Types
- Resources
- Bookings
- Booking Items
- Approvals
- Maintenance
- Usage Logs
- Cancellations

The database also contains sample records for demonstration and testing.

## 8. Project Structure

```text
Smart-Campus-Booking-System/
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── database/
│   └── smart_campus_db.sql
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 9. Installation and Setup

### Prerequisites

- Node.js 18 or above
- MySQL Server 8 or above
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/pkc98820-maker/Smart-Campus-Booking-System.git
cd Smart-Campus-Booking-System
```

### Step 2: Configure the Database

Open MySQL Workbench and configure the `smart_campus_db` database.

The SQL file is available at:

```text
database/smart_campus_db.sql
```

**Important:** The SQL script drops and recreates the project database. Back up existing data before running it. If you already have the database and want to preserve its records, do not execute the reset script.

### Step 3: Configure Backend

Go to the backend folder:

```bash
cd backend
```

Create a `.env` file using `.env.example` and enter your MySQL configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_campus_db
DB_PORT=3306
PORT=5000
```

Keep your actual `.env` file private. Never upload passwords to GitHub.

### Step 4: Start Backend

```bash
npm install
npm run dev
```

Backend URL:

`http://localhost:5000`

Health Check:

`http://localhost:5000/api/health`

### Step 5: Start Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 10. Sample Database Information

The project database includes sample records:

- 12 Resources
- 10 Registered Users
- 46 Bookings
- 12 Pending Requests (as shown in the sample dashboard)

## 11. Advantages

- Centralized resource management.
- Easy booking tracking.
- Reduced manual work.
- Organized database records.
- Simple and user-friendly dashboard.
- Faster booking approval process.

## 12. Future Scope

- Student and faculty login authentication.
- Role-based access control.
- Real-time resource availability.
- Automatic booking conflict detection.
- Email notifications for booking updates.
- Advanced reports and analytics.

## 13. Conclusion

The Smart Campus Resource & Lab Booking Management System provides a centralized solution for managing campus resources and booking requests. It combines a React frontend, Express backend, and MySQL database to make resource management more efficient, organized, and accessible.

---

**Developed as a DBMS Capstone Project.**