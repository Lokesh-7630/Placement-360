import mongoose from "mongoose";

const placementDriveSchema = new mongoose.Schema({
    companyName: { type: String, required: true, trim: true, maxlength: 120 },
    jobRole: { type: String, required: true, trim: true, maxlength: 120 },
    jobDescription: { type: String, trim: true, maxlength: 5000, default: "" },
    location: { type: String, trim: true, maxlength: 160, default: "" },
    packageLPA: { type: Number, min: 0, default: null },
    eligibleBranches: { type: [String], default: [] },
    graduationYears: { type: [Number], default: [] },
    minimumCGPA: { type: Number, min: 0, max: 10, default: null },
    requiredSkills: { type: [String], default: [] },
    applicationDeadline: { type: Date, required: true },
    driveDate: { type: Date, default: null },
    status: { type: String, enum: ["draft", "open", "closed", "completed"], default: "draft" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true }
}, { timestamps: true });

placementDriveSchema.index({ status: 1, applicationDeadline: 1 });
export default mongoose.model("PlacementDrive", placementDriveSchema);
