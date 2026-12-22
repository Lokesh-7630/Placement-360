
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            select: false
        },

        role: {
            type: String,
            enum: ["student", "faculty", "placementOfficer", "admin"],
            default: "student"
        },

        isActive: {
            type: Boolean,
            default: false
        },

        // Email account activation
        activationTokenHash: {
            type: String,
            select: false
        },

        activationTokenExpires: {
            type: Date,
            select: false
        },

        // One-time password recovery token (only its hash is stored).
        passwordResetTokenHash: {
            type: String,
            select: false
        },

        passwordResetExpires: {
            type: Date,
            select: false
        },

        // Student information
        skills: {
            type: [String],
            default: []
        },

        branch: {
            type: String
        },

        // Faculty can be assigned to more than one department.
        // For students, the existing single branch field remains in use.
        branches: {
            type: [String],
            default: []
        },

        graduationYear: {
            type: Number
        },

        cgpa: {
            type: Number,
            min: 0,
            max: 10,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
