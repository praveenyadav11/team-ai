const jwt = require("jsonwebtoken");

const generateToken = (res, userId) => {
  const token = jwt.sign({
    userId
  }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true, // JS on the frontend cannot access this cookie — mitigates XSS token theft
    secure: process.env.NODE_ENV === "production", // HTTPS only in prod
    sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax", // works better for local dev
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });
};

module.exports = generateToken;