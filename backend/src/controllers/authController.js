const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res
            .status(400)
            .json({ message: "Please enter both email and password." });
    }
    try {
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const payload = { user: { id: user.id } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "3h" },
            (err, token) => {
                if (err) {
                    console.error("JWT Error:", err);
                    return res
                        .status(500)
                        .json({ message: "Error signing token" });
                }
                res.status(200).json({ token });
            }
        );
    } catch (e) {
        console.error("Login Error:", e.message);
        res.status(500).json({ message: "Server Error" });
    }
};

const registerUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Please enter all fields" });
    }
    try {
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ message: "Email already in use" });
        }

        user = new User({
            email: email.toLowerCase(),
            password,
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = { user: { id: user.id } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "3h" },
            (err, token) => {
                if (err) {
                    console.error("JWT Error:", err);
                    return res
                        .status(500)
                        .json({ message: "Error signing token" });
                }
                res.status(201).json({ token });
            }
        );
    } catch (e) {
        console.error("Register Error:", e.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

module.exports = {
    loginUser,
    registerUser,
};
