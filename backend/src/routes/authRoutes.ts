import { Router } from "express";
import { body } from "express-validator";
import { login, register, getMe, getUsers, createUser, deleteUser } from "../controllers/authController";
import { protect, authorize } from "../middleware/auth";

const router = Router();

const userValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").optional().isIn(["admin", "teacher"]).withMessage("Role must be admin or teacher"),
];

router.post("/register", protect, authorize("admin"), userValidation, register);

router.get("/users", protect, authorize("admin"), getUsers);
router.post("/users", protect, authorize("admin"), userValidation, createUser);
router.delete("/users/:id", protect, authorize("admin"), deleteUser);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

router.get("/me", protect, getMe);

export default router;
