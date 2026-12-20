
import mongoose from "mongoose";
import normalizeLegacyDepartments from "../utils/normalizeLegacyDepartments.js";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        try {
            await normalizeLegacyDepartments();
        } catch (migrationError) {
            // Runtime alias matching continues to support legacy branch values.
            console.error("Legacy department normalization failed:", migrationError.message);
        }
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;
