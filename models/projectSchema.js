const mongoose = require("mongoose");

let projectSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, "Project title is required"],
        unique: true,
        minlength: [3, "Project title must contain at least 3 characters"]
    },
    description: {
        type: String,
        required: [true, "Project description is required"]
    },
    category: {
        type: String,
        required: [true, "Category is required"]
    },
    budget: {
        type: Number,
        required: true,
        min: [1, "Budget must be positive"]
    },
    duration: {
        type: String,
        required: true
    },
    skillsRequired: {
        type: [String],
        required: true
    },
    clientName: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ["Open", "In Progress", "Completed"],
        default: "Open"
    }
}, { timestamps: true });

let projectModel = mongoose.model("projects", projectSchema);

module.exports = projectModel;
