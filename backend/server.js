
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

const asyncRoute = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Health Check
app.get('/api/health', asyncRoute(async (_req, res) => {
  const [rows] = await db.query('SELECT 1 AS db_connected');

  res.json({
    success: true,
    message: 'API and MySQL connected',
    database: rows[0].db_connected === 1
  });
}));

// Dashboard Statistics
app.get('/api/dashboard', asyncRoute(async (_req, res) => {
  const [[bookingCount]] = await db.query(
    'SELECT COUNT(*) AS total FROM bookings'
  );

  const [[resourceCount]] = await db.query(
    'SELECT COUNT(*) AS total FROM resources'
  );

  const [[userCount]] = await db.query(
    'SELECT COUNT(*) AS total FROM users'
  );

  const [[pendingCount]] = await db.query(
    "SELECT COUNT(*) AS total FROM bookings WHERE booking_status='Pending'"
  );

  res.json({
    success: true,
    stats: {
      bookings: bookingCount.total,
      resources: resourceCount.total,
      users: userCount.total,
      pending: pendingCount.total
    }
  });
}));

// Get All Bookings
app.get('/api/bookings', asyncRoute(async (_req, res) => {
  const [rows] = await db.query(`
    SELECT
      b.booking_id,
      b.user_id,
      u.full_name,
      b.booking_date,
      b.start_time,
      b.end_time,
      b.booking_status,
      b.purpose,
      GROUP_CONCAT(
        DISTINCT r.resource_name
        ORDER BY r.resource_name
        SEPARATOR ', '
      ) AS resources
    FROM bookings b
    LEFT JOIN users u ON u.user_id = b.user_id
    LEFT JOIN booking_items bi ON bi.booking_id = b.booking_id
    LEFT JOIN resources r ON r.resource_id = bi.resource_id
    GROUP BY
      b.booking_id,
      b.user_id,
      u.full_name,
      b.booking_date,
      b.start_time,
      b.end_time,
      b.booking_status,
      b.purpose
    ORDER BY b.booking_id DESC
  `);

  res.json({
    success: true,
    count: rows.length,
    bookings: rows
  });
}));

// Update Booking Status
app.patch('/api/bookings/:id/status', asyncRoute(async (req, res) => {
  const { status } = req.body;

  if (!['Pending', 'Approved', 'Rejected', 'Cancelled'].includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking status'
    });
  }

  const [result] = await db.query(
    'UPDATE bookings SET booking_status=? WHERE booking_id=?',
    [status, req.params.id]
  );

  if (!result.affectedRows) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found'
    });
  }

  res.json({
    success: true,
    message: `Booking ${status.toLowerCase()}`,
    booking_id: Number(req.params.id),
    status
  });
}));

// Get All Resources - Compatible with Existing MySQL Database
app.get('/api/resources', asyncRoute(async (_req, res) => {
  const [rows] = await db.query(`
    SELECT
      r.resource_id,
      r.resource_name,
      r.resource_id AS resource_code,
      r.availability_status AS resource_status,
      l.capacity,
      rt.type_name,
      l.location_name
    FROM resources r
    LEFT JOIN resource_types rt
      ON rt.type_id = r.type_id
    LEFT JOIN locations l
      ON l.location_id = r.location_id
    ORDER BY r.resource_id
  `);

  res.json({
    success: true,
    resources: rows
  });
}));

// Get All Users
app.get('/api/users', asyncRoute(async (_req, res) => {
  const [rows] = await db.query(`
    SELECT
      user_id,
      full_name,
      email,
      user_role,
      department_id
    FROM users
    ORDER BY user_id
  `);

  res.json({
    success: true,
    users: rows
  });
}));

// Create New Booking
app.post('/api/bookings', asyncRoute(async (req, res) => {
  const {
    user_id,
    booking_date,
    start_time,
    end_time,
    purpose
  } = req.body;

  if (!user_id || !booking_date || !start_time || !end_time || !purpose) {
    return res.status(400).json({
      success: false,
      message: 'Please fill all required fields'
    });
  }

  const [result] = await db.query(
    `INSERT INTO bookings
      (user_id, booking_date, start_time, end_time, booking_status, purpose)
     VALUES (?, ?, ?, ?, 'Pending', ?)`,
    [user_id, booking_date, start_time, end_time, purpose]
  );

  res.status(201).json({
    success: true,
    booking_id: result.insertId,
    message: 'Booking created'
  });
}));

// Error Handler
app.use((err, _req, res, _next) => {
  console.error(err.message);

  res.status(500).json({
    success: false,
    message: err.code === 'ER_ACCESS_DENIED_ERROR'
      ? 'MySQL access denied. Check DB_USER and DB_PASSWORD in backend/.env.'
      : err.message
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
