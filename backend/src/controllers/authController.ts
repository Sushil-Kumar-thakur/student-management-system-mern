import { Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { validationResult } from "express-validator";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/auth";

const signToken = (userId: string) => {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"],
  };
  return jwt.sign({ userId }, process.env.JWT_SECRET!, options);
};

const formatUser = (user: { _id: unknown; name: string; email: string; role: string; createdAt?: Date }) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

export const register = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ success: false, message: "Email already registered" });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed, role: role || "teacher" });

  res.status(201).json({ success: true, data: { user: formatUser(user) } });
};

export const login = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const token = signToken(user._id.toString());
  res.json({
    success: true,
    data: { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token },
  });
};

export const getMe = async (req: AuthRequest, res: Response) => {
  res.json({
    success: true,
    data: {
      user: {
        id: req.user!._id,
        name: req.user!.name,
        email: req.user!.email,
        role: req.user!.role,
      },
    },
  });
};

export const getUsers = async (_req: AuthRequest, res: Response) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ success: true, data: { users: users.map(formatUser) } });
};

export const createUser = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ success: false, message: "Email already registered" });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed, role: role || "teacher" });

  res.status(201).json({ success: true, data: { user: formatUser(user) } });
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  if (req.user!._id.toString() === id) {
    return res.status(400).json({ success: false, message: "You cannot delete your own account" });
  }

  const user = await User.findByIdAndDelete(id);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.json({ success: true, message: "User deleted" });
};
