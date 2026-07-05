const User = require("../models/User");
const jwt = require("jsonwebtoken")

const signUp = async(req,res) => {
    try {
        const { name, email, password, role } = req.body;
        if(!name || !email || !password || !role ) {
            return res.status(400).json({
                success: false,
                message: "All fields required"
            });
        }
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({
                succes: false,
                message: "User already exists"
            });
        } 

        const user = await User.create({
            name,
            email,
            password,
            role
        });
        res.status(201).json({
            success: true,
            msg: "SignUp successfull",
            user
        });
    } catch(e) {
        res.status(500).json({
            success: false,
            msg: "Server error"
        });
    }
};

const login = async(req,res) => {
    try {
        const { email, password } = req.body;
        if(!email || !password) {
            return res.status(400).json({
                success: false,
                msg: "Enter all fields"
            });
        }
        
        const user = await User.findOne({ email });
        if(!user) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            });
        }
        if(password !== user.password) {
            return res.status(404).json({
                success: false,
                msg: "Invalid password"
            });
        }
        const token = jwt.sign(
            {
            id: user._id,
            role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );
        res.status(200).json({
            success: true,
            msg: "Login successful",
            token,
            user : {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    } catch(err) {
        console.log(err);
        res.status(500).json({
            success: false,
            msg: "Server error"
        });
    }
};

module.exports = { signUp, login };