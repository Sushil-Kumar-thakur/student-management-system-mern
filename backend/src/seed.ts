import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db";
import { User } from "./models/User";
import { Student } from "./models/Student";

dotenv.config();

const seed = async () => {
  await connectDB();

  await User.deleteMany({});
  await Student.deleteMany({});

  const admin = await User.create({
    name: "Sushil Kumar",
    email: "admin@sms.com",
    password: await bcrypt.hash("admin123", 12),
    role: "admin",
  });

  await User.create({
    name: "Demo Teacher",
    email: "teacher@sms.com",
    password: await bcrypt.hash("teacher123", 12),
    role: "teacher",
  });

  const sampleStudents = [
    {
      studentId: "STU2025001",
      firstName: "Rahul",
      lastName: "Sharma",
      email: "rahul.sharma@student.com",
      phone: "+91 9876543210",
      dateOfBirth: new Date("2002-05-15"),
      gender: "male" as const,
      course: "B.Tech Computer Science",
      department: "Computer Science",
      enrollmentDate: new Date("2024-08-01"),
      status: "active" as const,
      address: "Shimla, Himachal Pradesh",
      createdBy: admin._id,
    },
    {
      studentId: "STU2025002",
      firstName: "Priya",
      lastName: "Verma",
      email: "priya.verma@student.com",
      phone: "+91 9876543211",
      dateOfBirth: new Date("2003-01-20"),
      gender: "female" as const,
      course: "BCA",
      department: "Information Technology",
      enrollmentDate: new Date("2024-08-01"),
      status: "active" as const,
      address: "Delhi, India",
      createdBy: admin._id,
    },
    {
      studentId: "STU2025003",
      firstName: "Amit",
      lastName: "Singh",
      email: "amit.singh@student.com",
      phone: "+91 9876543212",
      dateOfBirth: new Date("2001-11-08"),
      gender: "male" as const,
      course: "MBA",
      department: "Business Administration",
      enrollmentDate: new Date("2023-08-01"),
      status: "graduated" as const,
      address: "Mumbai, Maharashtra",
      createdBy: admin._id,
    },
    {
      studentId: "STU2025004",
      firstName: "Neha",
      lastName: "Gupta",
      email: "neha.gupta@student.com",
      phone: "+91 9876543213",
      dateOfBirth: new Date("2002-09-12"),
      gender: "female" as const,
      course: "B.Sc Mathematics",
      department: "Science",
      enrollmentDate: new Date("2024-08-01"),
      status: "inactive" as const,
      address: "Jaipur, Rajasthan",
      createdBy: admin._id,
    },
    {
      studentId: "STU2025005",
      firstName: "Vikram",
      lastName: "Patel",
      email: "vikram.patel@student.com",
      phone: "+91 9876543214",
      dateOfBirth: new Date("2002-03-25"),
      gender: "male" as const,
      course: "B.Tech Electronics",
      department: "Electronics",
      enrollmentDate: new Date("2024-08-01"),
      status: "active" as const,
      address: "Ahmedabad, Gujarat",
      createdBy: admin._id,
    },
  ];

  await Student.insertMany(sampleStudents);

  console.log("Database seeded successfully!");
  console.log("Admin login: admin@sms.com / admin123");
  console.log("Teacher login: teacher@sms.com / teacher123");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
