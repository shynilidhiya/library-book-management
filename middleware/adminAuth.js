// middleware/adminAuth.js
require('dotenv').config();

const ADMIN_API_KEY = process.env.ADMIN_API_KEY || 'admin-secret';

module.exports = function (req, res, next) {
  const key = req.get('x-admin-key') || req.query.adminKey;
  if (!key || key !== ADMIN_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized. Admin API key required.' });
  }
  next();
};
