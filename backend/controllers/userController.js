import User from "../models/User.js";
import bcrypt from "bcryptjs";

export async function getProfile(req, res) {
  const user = await User.findById(req.user._id).select("-password");
  res.json({ success: true, data: { user } });
}

export async function updateProfile(req, res, next) {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ success: false, message: "Name is required" });
    const user = await User.findByIdAndUpdate(req.user._id, { name: name.trim() }, { new: true }).select("-password");
    res.json({ success: true, message: "Profile updated", data: { user } });
  } catch (err) { next(err); }
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword !== confirmPassword)
      return res.status(400).json({ success: false, message: "Valid password fields are required" });
    const user = await User.findById(req.user._id).select("+password");
    if (!(await bcrypt.compare(currentPassword, user.password)))
      return res.status(400).json({ success: false, message: "Current password is incorrect" });
    if (newPassword.length < 6)
      return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: "Password changed successfully" });
  } catch (err) { next(err); }
}
