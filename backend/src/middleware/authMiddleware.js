const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // Get token from the header, looking for 'authorization'
    const tokenHeader = req.header("authorization");

    // Check if no token is provided
    if (!tokenHeader) {
        return res
            .status(401)
            .json({ message: "No token, authorization failed" });
    }

    try {
        // The header format is "Bearer <token>". We split and get the second part.
        const token = tokenHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token format is invalid" });
        }

        // Verify the token using the secret from your .env file
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the user's info from the token payload to the request object
        req.user = decoded.user;

        // Proceed to the next step (the actual route controller)
        next();
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = authMiddleware;
