// src/utils/auth.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const hashPassword = async (plain) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
};

const comparePassword = async (plain, hashed) => {
  return bcrypt.compare(plain, hashed);
};

const signToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXP || '7d' });
};

module.exports = { hashPassword, comparePassword, signToken };
