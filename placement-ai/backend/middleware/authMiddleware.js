import jwt from "jsonwebtoken";


export const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        console.log("Authorization header exists:", !!authHeader);
        console.log("JWT secret loaded:", !!process.env.JWT_SECRET);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];


       


 
 
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("JWT verification successful");

        req.user = {
            id: decoded.id,
            role: decoded.role
        };

        next();

    } catch (error) {
        console.error("JWT verification error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token",
            error: error.message
        });
    }
};

// Role-based authorization
export const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You are not authorized to access this resource"
            });
        }

        next();
    };
};
