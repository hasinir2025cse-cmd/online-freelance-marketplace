const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const userModel = require('./Schemas/userSchema');
const projectModel = require('./Schemas/projectSchema');
const applicationModel = require('./Schemas/applicationSchema');
require('dotenv').config();
const helmet = require('helmet');
const limiter = require('express-rate-limit');

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());

const ratelimit = limiter.rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 20,
    message: "Please Try After 5 mins"
});
app.use("/login", ratelimit);
app.use("/register", ratelimit);

//// JWT Token Middleware
function middleware(req, res, next) {
    let auth = req.headers.authorization;
    if (!auth) {
        res.status(401).send({ "message": "Unauthorized User" });
    } else {
        let token = auth.split(" ")[1];
        if (!token) {
            res.status(401).send({ "message": "Unauthorized User" });
        } else {
            jwt.verify(token, process.env.secret_Key, (err, success) => {
                if (success) {
                    req.user = success;
                    next();
                } else {
                    res.status(401).send({ "message": "Invalid Token" });
                }
            });
        }
    }
}

// Admin Only Middleware
function AuthMiddleware(req, res, next) {
    if (req.user.role != "admin") {
        res.status(401).send({ "message": "Only Admins Are Allowed" });
    } else {
        next();
    }
}

// Client or Admin Middleware
function ClientAuthMiddleware(req, res, next) {
    if (req.user.role != "client" && req.user.role != "admin") {
        res.status(401).send({ "message": "Only Clients or Admins Are Allowed" });
    } else {
        next();
    }
}

// 1. Register Endpoint
app.post('/register', (req, res) => {
    let userCred = req.body;
    try {
        bcrypt.hash(userCred.password, 10, async (err, hpass) => {
            if (hpass) {
                userCred.password = hpass;
                try {
                    let data = await userModel.create(userCred);
                    res.status(201).send({ "message": "Your Information Registered" });
                } catch (dbErr) {
                    res.status(400).send({ "message": dbErr.message });
                }
            }
        });
    } catch (err) {
        console.log(err);
    }
});

// 2. Login Endpoint
app.post('/login', async (req, res) => {
    let userCred = req.body;
    try {
        let data = await userModel.findOne({ email: userCred.email });
        if (!data) {
            res.status(404).send({ "message": "User not Found" });
        } else {
            bcrypt.compare(userCred.password, data.password, (err, success) => {
                if (success) {
                    jwt.sign({ id: data._id, role: data.role, email: data.email }, process.env.secret_Key, (err, token) => {
                        if (token) {
                            res.send({
                                "message": "User Login Success",
                                "Token": token,
                                "userId": data._id,
                                "role": data.role,
                                "name": data.name
                            });
                        } else {
                            res.send({ "message": "Token Not Generated" });
                        }
                    });
                } else {
                    res.status(401).send({ "message": "Incorrect Password" });
                }
            });
        }
    } catch (err) {
        console.log(err);
    }
});

// 3. Get All Projects
app.get('/projects', middleware, async (req, res) => {
    try {
        let data = await projectModel.find();
        res.send(data);
    } catch (err) {
        console.log(err);
    }
});

// 4. Search Specific Project by Title
app.get('/projects/:title', middleware, async (req, res) => {
    let projectTitle = req.params.title;
    try {
        let data = await projectModel.find({ title: { $regex: projectTitle, $options: 'i' } });
        if (!data || data.length === 0) {
            res.status(404).send({ "message": "Project Not Found" });
        } else {
            res.status(200).send(data);
        }
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
});

// 5. Client Add New Project
app.post('/addProject', middleware, ClientAuthMiddleware, async (req, res) => {
    let projectData = req.body;
    try {
        let data = await projectModel.create(projectData);
        res.status(201).send({ "message": "New Project Added Successfully", "data": data });
    } catch (err) {
        console.log(err);
        res.status(500).send({ "message": "Failed to Add Project", "error": err.message });
    }
});

// 6. Freelancer Apply for a Project
app.post('/applyProject', middleware, async (req, res) => {
    let applicationData = req.body;
    try {
        let data = await applicationModel.create(applicationData);
        res.status(201).send({ "message": "Application Submitted Successfully", "data": data });
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
        console.log(err);
    }
});

// 7. Freelancer View My Applied Projects
app.get('/myapplications/:id', middleware, async (req, res) => {
    let freelancerId = req.params.id;
    try {
        let data = await applicationModel.find({ freelancerId: freelancerId }).populate('freelancerId').populate('projectId');
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
        console.log(err);
    }
});

// 8. Freelancer View Applications on Specific Date
app.get('/myapplications/:id/:date', middleware, async (req, res) => {
    let id = req.params.id;
    let userDate = new Date(req.params.date);
    let stringDate = userDate.getDate() + "/" + (userDate.getMonth() + 1) + "/" + userDate.getFullYear();
    try {
        let data = await applicationModel.find({ freelancerId: id, appliedDate: stringDate }).populate('freelancerId').populate('projectId');
        res.send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
        console.log(err);
    }
});

// 9. Client View All Applications for a Project
app.get('/projectApplications/:projectId', middleware, ClientAuthMiddleware, async (req, res) => {
    let projectId = req.params.projectId;
    try {
        let data = await applicationModel.find({ projectId: projectId }).populate('freelancerId').populate('projectId');
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
});

// 10. Client Accept/Reject Freelancer Application
app.put('/updateApplication/:id', middleware, ClientAuthMiddleware, async (req, res) => {
    let appId = req.params.id;
    let { status } = req.body;
    try {
        let data = await applicationModel.findByIdAndUpdate(appId, { status: status }, { new: true });
        res.status(200).send({ "message": "Application Status Updated", "data": data });
    } catch (err) {
        res.status(500).send({ "message": "Failed to Update Status" });
    }
});

// 11. Admin View All Users
app.get('/users', middleware, AuthMiddleware, async (req, res) => {
    try {
        let data = await userModel.find();
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" });
    }
});

// Connecting To Database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log(err));

// Assigning A Port Number
app.listen(process.env.port, () => {
    console.log('Server is running on port ' + process.env.port);
});
