import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { isValidEmail } from "../utils/validators.js";

const safeUser = user => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt
});

export async function register(req, res, next) {
  try {
    const { name, email, password, confirmPassword } = req.body;
    if (!name || !email || !password || !confirmPassword)
      return res.status(400).json({ success: false, message: "All fields are required" });
    if (!isValidEmail(email))
      return res.status(400).json({ success: false, message: "Invalid email" });
    if (password !== confirmPassword)
      return res.status(400).json({ success: false, message: "Passwords do not match" });
    if (password.length < 6)
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(409).json({ success: false, message: "Email already registered" });

    const user = await User.create({ name, email: email.toLowerCase(), password });
    res.status(201).json({ success: true, message: "Registration successful", data: { user: safeUser(user), token: generateToken(user) } });
  } catch (err) { next(err); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select("+password");
    if (!user || !(await user.comparePassword(password || "")))
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    res.json({ success: true, message: "Login successful", data: { user: safeUser(user), token: generateToken(user) } });
  } catch (err) { next(err); }
}

export async function me(req, res) {
  res.json({ success: true, data: { user: req.user } });
}

export async function logout(req, res) {
  res.json({ success: true, message: "Logged out successfully" });
}
