const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your_email@gmail.com',
      pass: 'your_app_password',
    },
  });

  await transporter.sendMail({
    from: '"Library System" <your_email@gmail.com>',
    to,
    subject,
    text,
  });
};

module.exports = sendEmail;
