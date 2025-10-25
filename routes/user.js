// utils/mailer.js
require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify transporter once at startup (non-blocking)
transporter.verify().then(() => {
  console.log('Email transporter ready');
}).catch(err => {
  console.warn('Mailer verify failed:', err.message);
});

async function sendMail(to, subject, text, html) {
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER;
  const info = await transporter.sendMail({ from, to, subject, text, html });
  return info;
}

async function sendIssueEmail(email, name, book, dueDate) {
  const subject = `Book Issued: ${book.title}`;
  const text = `Hi ${name},\n\nYou have borrowed "${book.title}" by ${book.author || 'Unknown'}. Due date: ${new Date(dueDate).toLocaleString()}.\n\nPlease return on or before the due date.\n\nThanks.`;
  return sendMail(email, subject, text);
}

async function sendReturnEmail(email, book) {
  const subject = `Book Returned: ${book.title}`;
  const text = `Hi,\n\nThank you for returning "${book.title}".\n\nHave a good day!`;
  return sendMail(email, subject, text);
}

module.exports = { sendMail, sendIssueEmail, sendReturnEmail, transporter };

