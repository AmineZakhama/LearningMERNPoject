const mongoose = require('mongoose');
const Joi = require('joi');

//USE YUP

// User Schema
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// Joi Validation
const validateUser = (userData) => {
  const schema = Joi.object({
    firstName: Joi.string().pattern(/^[A-Za-z]+$/).required(),
    lastName: Joi.string().pattern(/^[A-Za-z]+$/).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  });

  return schema.validate(userData);
};

module.exports = { User, validateUser };
