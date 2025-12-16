const User = require("../model/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
exports.registerUser = async(req, res) => {
    try {
        const {email, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser)
            return res.status(400).json({message: "Email already exists!"});
        const hashed = await bcrypt.hash(String(password), 10);
        const newuser = User.create({email, password: hashed});
        res.status(201).json({message: "User registered successfully!", newuser});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
}
exports.loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user)
            return res.status(400).json({message: "Invalid email or password"});
        const isMatch = await bcrypt.compare(String(password), user.password);
        if(!isMatch)
            return res.status(400).json({message: "Invalid Password!"});
        const token = jwt.sign(
            {id: user._id, email: user.email},
            process.env.JWT_SECRET,
            {expiresIn: "1d"});
        return res.json({message: "Login successful!", token});
    } catch (error) {
         res.status(400).json({error: error.message});
    }   
}
