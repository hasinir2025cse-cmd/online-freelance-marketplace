const mongoose = require('mongoose');

let applicationSchema = mongoose.Schema({
    freelancerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: [true, "FreelancerId is mandatory"]
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "projects",
        required: [true, "ProjectId is mandatory"]
    },
    appliedDate: {
        type: String,
        default: new Date().toLocaleDateString()
    },
    bidAmount: {
        type: Number,
        required: [true, "Bid Amount is mandatory"]
    },
    proposalMessage: {
        type: String,
        default: "Interested in working on this project"
    },
    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending"
    }
}, { timestamps: true });

let applicationModel = mongoose.model("applications", applicationSchema);
module.exports = applicationModel;
