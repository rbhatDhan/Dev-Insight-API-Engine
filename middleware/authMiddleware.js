const jwt = require("jsonwebtoken");

exports.protect = (req, res, next) => {
    try {
        let token;

        // Check if Authorization header exists and starts with Bearer
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            // Extract token (remove "Bearer ")
            token = req.headers.authorization.split(" ")[1];
        }

        // If no token
        if (!token) {
            return res.status(401).json({
                message: "No token, access denied"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user info to request
        req.user = decoded;

        // Move to next middleware/controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }
};