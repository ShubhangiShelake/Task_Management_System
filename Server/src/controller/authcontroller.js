const user = require('../modules/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register User
const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check user exists
        const UserExists = await user.findOne({ email });

        if (UserExists) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = await user.create({
            name,
            email,
            password: hashPassword
        });

        res.status(201).json({
            message: "Registration Successful",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Login User
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Find user
        const User = await user.findOne({ email });

        if (!User) {
            return res.status(400).json({
                message: "Invalid Email"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            User.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: User._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = { registerUser, loginUser };