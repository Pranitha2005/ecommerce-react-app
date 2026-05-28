const jwt = require("jsonwebtoken");

const adminMiddleware = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "No token"
        });
    }

    try {

        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (verified.role !== "admin") {

            return res.status(403).json({
                message: "Access Denied"
            });
        }

        next();

    } catch (error) {

        res.status(400).json({
            message: "Invalid Token"
        });
    }
};

module.exports = adminMiddleware;