import { Router } from "express";
import { body } from "express-validator";
import {
  getStats,
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

const studentValidation = [
  body("studentId").trim().notEmpty().withMessage("Student ID is required"),
  body("firstName").trim().notEmpty().withMessage("First name is required"),
  body("lastName").trim().notEmpty().withMessage("Last name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").trim().notEmpty().withMessage("Phone is required"),
  body("dateOfBirth").isISO8601().withMessage("Valid date of birth is required"),
  body("gender").isIn(["male", "female", "other"]).withMessage("Valid gender is required"),
  body("course").trim().notEmpty().withMessage("Course is required"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("enrollmentDate").isISO8601().withMessage("Valid enrollment date is required"),
];

router.use(protect);

router.get("/stats", getStats);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.post("/", studentValidation, createStudent);
router.put("/:id", studentValidation, updateStudent);
router.delete("/:id", authorize("admin"), deleteStudent);

export default router;
