const users = require('../Models/user-model');
const asyncWrapper = require('../middlewares/asyncWrapper');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const HTTPStatus = require("../Utiles/HTTPStatus");
const generateToken = require('../Utiles/JWTGenerator');
require('dotenv').config();

const getUsers = asyncWrapper(async (req, res) => {
    const query = req.query;
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const allUsers = await users.find({},{password:0,"__v":0}).limit(limit).skip(skip);
    res.status(200).json({ status: HTTPStatus.SUCCESS, data: allUsers });
});

const register = asyncWrapper(async (req, res) => {
    const {firstName,secondName  , email, password} = req.body;

    const existingUser = await users.findOne({ email});
    if(existingUser){
        return res.status(400).json({ status: HTTPStatus.FAIL, message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new users({ firstName,secondName, email, password: hashedPassword });

    const token =  jwt.sign({ id: newUser._id, email: newUser.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    newUser.token = token;

    await newUser.save();
    res.status(201).json({ status:HTTPStatus.SUCCESS, data: {user:newUser}  });
});

const login = asyncWrapper(async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        return res.status(400).json({ status: HTTPStatus.FAIL, message: "Please provide email and password" });
    }

    const user = await users.findOne({ email : email });
    if(!user){
        return res.status(400).json({ status: HTTPStatus.FAIL, message: "Invalid email or password" });
    }

    const validPassword = user ? await bcrypt.compare(password, user.password) : false;
    if(!validPassword){
        return res.status(400).json({ status: HTTPStatus.FAIL, message: "Invalid email or password" });
    }

    const token = generateToken({ id: user._id, email: user.email });
    user.token = token;
    if (user && validPassword) {
        return res.status(200).json({ status:HTTPStatus.SUCCESS, message: "Login successful", token });
    }

});

module.exports = {
    getUsers,
    register,
    login
};