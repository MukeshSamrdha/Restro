const Joi = require('joi')

const signupValidation = (req, res, next) => {
    const scheme = Joi.object({
      firstname: Joi.string().min(1).max(100).required().messages({
        "string.empty": "First Name Is Required",
        "string.min": "First Name Must Be Atleast 1 Character Long",
        "string.max": "First Name Cannot Exceed 100 Charaters",
      }),
      lastname: Joi.string().min(1).max(100).required().messages({
        "string.empty": "Last name is required.",
        "string.min": "Last name must be at least 1 character long.",
        "string.max": "Last name cannot exceed 100 characters.",
      }),
      email: Joi.string().email().required().messages({
        "string.empty": "Email is required.",
        "string.email": "Email must be a valid email address.",
      }),
      phonenumber: Joi.string()
        .length(10)
        .pattern(/^[0-9]+$/)
        .required()
        .messages({
          "string.empty": "Phone number is required.",
          "string.length": "Phone number must be exactly 10 digits.",
          "string.pattern.base": "Phone number must contain only digits.",
        }),
      createpassword: Joi.string()
        .min(7)
        .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).+$"))
        .required()
        .messages({
          "string.empty": "Password is required.",
          "string.min": "Password must be at least 8 characters long.",
          "string.pattern.base":
            "Password must contain uppercase, lowercase, number, and special character.",
        }),

      confirmpassword: Joi.any()
        .equal(Joi.ref("createpassword"))
        .required()
        .messages({
          "any.only": "Passwords do not match.",
          "any.required": "Please confirm your password.",
        }),
    });

    const { error } = scheme.validate(req.body);
    if (error) {
      const firstError = error.details[0].message;
      console.log(firstError)
        return res.status(400).json({ message: firstError });
  }
  next();
}

module.exports = { signupValidation };