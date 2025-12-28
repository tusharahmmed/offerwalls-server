/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
import nodemailer from 'nodemailer';
import config from '../config';
require('dotenv').config();

// nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // provider
  auth: {
    user: config.node_mailer.email, // email
    pass: config.node_mailer.password, // password or app-specific password
  },
});

// Function to send email
const sendMail = (to: any, subject: any, html: any, text: any = '') => {
  const mailOptions = {
    from: process.env.EMAIL_USER, // Sender email address
    to: to, // Recipient email address
    subject: subject,
    text: text, // text body
    html: html, // (optional)
  };

  return transporter.sendMail(mailOptions);
};

export default sendMail;
