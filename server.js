// server.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const adminAuth = require('./middleware/adminAuth');
const { startScheduler } = require('./tasks/reminders');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Connect DB
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/librarydb');

// Routes
app.use('/admin', adminAuth, adminRoutes); // admin routes protected
app.use('/user', userRoutes);

// Health
app.get('/', (req, res) => res.send('Library Management API is running'));

// Start reminder scheduler if email configured
if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  startScheduler();
} else {
  console.log('Mailer not configured; reminders disabled. Set EMAIL_* env vars to enable.');
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});