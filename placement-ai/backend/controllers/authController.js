
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Student Registration
export const registerStudent = async (req, res) => {
    try {
        const { name, email, password, branch, graduationYear, skills } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // Check whether email already exists
        const existingStudent = await Student.findOne({
            email: email.toLowerCase()
        });

        if (existingStudent) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create student
        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            branch,
            graduationYear,
            skills,
            role: "student"
        });

        return res.status(201).json({
            message: "Student registered successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Server error during registration"
        });
    }
};

// Student / Faculty / Admin Login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user and explicitly include password
        const user = await Student.findOne({
            email: email.toLowerCase().trim()
        }).select("+password");

        console.log("USER FOUND:", !!user);
console.log("EMAIL:", user?.email);
console.log("HASH EXISTS:", !!user?.password);
console.log("HASH LENGTH:", user?.password?.length);

        if (!user || !user.password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
console.log("PASSWORD MATCH:", isMatch);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        // Check account status
        if (user.isActive === false) {
            return res.status(403).json({
                message: "Your account is not activated"
            });
        }




        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );
        
        const testDecoded = jwt.verify(
    token,
    process.env.JWT_SECRET
);



        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Server error during login"
        });
    }
};
