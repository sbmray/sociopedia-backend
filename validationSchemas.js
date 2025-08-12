import Joi from "joi";

// User registration validation
export const registerValidation = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().max(50).required(),
  password: Joi.string().min(5).required(),
  picturePath: Joi.string().allow("").optional(),
  friends: Joi.array().items(Joi.string()).optional(),
  location: Joi.string().optional(),
  occupation: Joi.string().optional(),
});

// User login validation
// export const loginValidation = Joi.object({
//   email: Joi.string().email().required(),
//   password: Joi.string().required(),
// });

export const loginValidation = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please enter a valid email address.",
    "string.empty": "Email is required.",
    "any.required": "Email is required plz send email key.",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password cannot be empty.",
    "any.required": "Password is required.",
  }),
});

// Post creation validation
// export const postValidation = Joi.object({
//   userId: Joi.string().required(),
//   description: Joi.string().allow("").optional(),
//   picturePath: Joi.string().allow("").optional(),
// });

export const postValidation = Joi.object({
  userId: Joi.string().required().messages({
    "string.base": "User ID must be a string.",
    "string.empty": "User ID is required.",
    "any.required": "User ID is required.",
  }),
  description: Joi.string().allow("").optional().messages({
    "string.base": "Description must be a string.",
  }),
  picturePath: Joi.string().allow("").optional().messages({
    "string.base": "Picture path must be a string.",
  }),
});

// User update validation
// export const userUpdateValidation = Joi.object({
//   firstName: Joi.string().min(2).max(50).optional(),
//   lastName: Joi.string().min(2).max(50).optional(),
//   location: Joi.string().optional(),
//   occupation: Joi.string().optional(),
//   picturePath: Joi.string().allow("").optional(),
// });

export const userUpdateValidation = Joi.object({
  firstName: Joi.string().min(2).max(50).optional().messages({
    "string.base": "First name must be a string.",
    "string.min": "First name must be at least 2 characters long.",
    "string.max": "First name cannot exceed 50 characters.",
  }),
  lastName: Joi.string().min(2).max(50).optional().messages({
    "string.base": "Last name must be a string.",
    "string.min": "Last name must be at least 2 characters long.",
    "string.max": "Last name cannot exceed 50 characters.",
  }),
  location: Joi.string().optional().messages({
    "string.base": "Location must be a string.",
  }),
  occupation: Joi.string().optional().messages({
    "string.base": "Occupation must be a string.",
  }),
  picturePath: Joi.string().allow("").optional().messages({
    "string.base": "Picture path must be a string.",
  }),
});

// Payment validation
export const paymentValidation = Joi.object({
  amount: Joi.number().positive().required().messages({
    "number.base": "Amount must be a number.",
    "number.positive": "Amount must be a positive number.",
    "any.required": "Amount is required.",
  }),
  currency: Joi.string().default("INR").optional().messages({
    "string.base": "Currency must be a string.",
  }),
});
