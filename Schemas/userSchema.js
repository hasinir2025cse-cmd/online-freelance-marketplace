const mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Atleast 3 char Needed In Name"]
    },
    email: {
        type: String,
        unique: [true, "Email Already Registered"],
        required: [true, "Please Pass EmailId"]
    },
    password: {
        type: String,
        required: [true, "Password Is Required"],
        minlength: [8, "Min 8 char Are Required"]
    },
    role: {
        type: String,
        required: [true, "Role Field is mandatory"],
        enum: ["client", "freelancer", "admin"]
    },
    skills: {
        type: [String],
        default: []
    },
    hourlyRate: {
        type: Number,
        default: 0,
        min: 0
    }
}, { timestamps: true });

let userModel = mongoose.model("Users", userSchema);

module.exports = userModel;
