# Smart Campus Resource & Lab Booking Management System

A complete starter capstone project using React (Vite), Express, and MySQL.
This package is self-contained and does not require MongoDB.

## Features
- Dashboard summary
- Booking list with search and status filters
- Approve / reject pending bookings
- Resource list
- User list
- MySQL schema with sample data (12 resources, 10 users, 46 bookings)
- REST API

## Requirements
- Node.js 18+
- MySQL Server 8+
- VS Code (recommended)

## 1. Create the database
Open MySQL Workbench or the MySQL command line and run the complete file:
`database/smart_campus_db.sql`

It creates `smart_campus_db`, tables, and sample records.

## 2. Configure backend
Open `backend/.env.example`, make a copy named `.env`, then enter your own MySQL password in `DB_PASSWORD`.
Do not share your password.

## 3. Install and start backend
In a terminal:
```bash
cd backend
npm install
npm run dev
```
Backend: http://localhost:5000
Test: http://localhost:5000/api/health

## 4. Install and start frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Important
- The SQL script resets only this project's database by dropping and recreating `smart_campus_db`. Back up any existing data before running it.
- If you want to keep your existing database and its 46 bookings, do NOT run the SQL script. Instead, configure `.env` to connect to your existing database.
- If the API reports `Access denied for user 'root'`, the password in `backend/.env` does not match the actual MySQL root password. This is a MySQL account issue, not a React issue.
