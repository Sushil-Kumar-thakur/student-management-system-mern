import mongoose, { Document, Schema, Types } from "mongoose";

export type StudentStatus = "active" | "inactive" | "graduated";

export interface IStudent extends Document {
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: "male" | "female" | "other";
  course: string;
  department: string;
  enrollmentDate: Date;
  status: StudentStatus;
  address: string;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    studentId: { type: String, required: true, unique: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
    course: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    enrollmentDate: { type: Date, required: true },
    status: { type: String, enum: ["active", "inactive", "graduated"], default: "active" },
    address: { type: String, default: "" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

studentSchema.index({ firstName: "text", lastName: "text", email: "text", studentId: "text" });

export const Student = mongoose.model<IStudent>("Student", studentSchema);
