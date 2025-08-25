const mongoose = require('mongoose');
const validator = require('validator');
const userSchema = new mongoose.Schema({
    firstName: { 
        type: String,
        required: true
    },
    secondName: {
        type: String,
        required: true,
    },
    email: { 
        type: String,
        required: true,
        unique: true ,
        validate: {
            validator: validator.isEmail,
            message: '{VALUE} is not a valid email'
        }
    },
    password: {
        type: String, 
        required: true 
    },
    token: {
        type: String
    }
});

const User = mongoose.model('User', userSchema);
module.exports = User;