import { Response } from "express";
import { validationResult } from "express-validator";
import { Student } from "../models/Student";
import { AuthRequest } from "../middleware/auth";

export const getStats = async (_req: AuthRequest, res: Response) => {
  const [total, active, inactive, graduated, byDepartment] = await Promise.all([
    Student.countDocuments(),
    Student.countDocuments({ status: "active" }),
    Student.countDocuments({ status: "inactive" }),
    Student.countDocuments({ status: "graduated" }),
    Student.aggregate([
      { $group: { _id: "$department", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  res.json({
    success: true,
    data: { total, active, inactive, graduated, byDepartment },
  });
};

export const getStudents = async (req: AuthRequest, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 10));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.department) filter.department = req.query.department;
  if (req.query.search) {
    const search = req.query.search as string;
    filter.$or = [
      { firstName: { $regex: search, $options: "i" } },
      { lastName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { studentId: { $regex: search, $options: "i" } },
    ];
  }

  const [students, total] = await Promise.all([
    Student.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Student.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: {
      students,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    },
  });
};

export const getStudent = async (req: AuthRequest, res: Response) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }
  res.json({ success: true, data: { student } });
};

export const createStudent = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  if (req.user!.role !== "admin" && req.body.status === "graduated") {
    return res.status(403).json({ success: false, message: "Only admins can mark students as graduated" });
  }

  const existing = await Student.findOne({
    $or: [{ email: req.body.email }, { studentId: req.body.studentId }],
  });
  if (existing) {
    return res.status(400).json({ success: false, message: "Student ID or email already exists" });
  }

  const student = await Student.create({ ...req.body, createdBy: req.user!._id });
  res.status(201).json({ success: true, data: { student } });
};

export const updateStudent = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  if (req.user!.role !== "admin" && req.body.status === "graduated") {
    return res.status(403).json({ success: false, message: "Only admins can mark students as graduated" });
  }

  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }
  res.json({ success: true, data: { student } });
};

export const deleteStudent = async (req: AuthRequest, res: Response) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }
  res.json({ success: true, message: "Student deleted successfully" });
};
