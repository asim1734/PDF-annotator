const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const tokenHeader = req.header("authorization");

    if (!tokenHeader) {
        return res
            .status(401)
            .json({ message: "No token, authorization failed" });
    }

    try {
        const token = tokenHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token format is invalid" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;

        next();
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = authMiddleware;
