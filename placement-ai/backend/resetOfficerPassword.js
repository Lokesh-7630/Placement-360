
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Student from "./models/Student.js";

dotenv.config();

const resetPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const password = "Officer@123";
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await Student.findOneAndUpdate(
            { email: "placementofficer@gmail.com" },
            { $set: { password: hashedPassword } },
            { new: true }
        ).select("+password");

        if (!user) {
            console.log("Placement Officer account not found!");
            return;
        }

        const verified = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Password updated successfully!");
        console.log("Hash length:", user.password.length);
        console.log("Password verified:", verified);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

resetPassword();
