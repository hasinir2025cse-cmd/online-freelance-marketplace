const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userSchema');
require('dotenv').config();

const Register = (req, res) => {
    let userCred = req.body;
    try {
        bcrypt.hash(userCred.password, 10, async (err, hpass) => {
            if (hpass) {
                userCred.password = hpass;
                try {
                    await userModel.create(userCred);
                    res.status(201).send({ "message": "Your Information Registered" });
                } catch (dbErr) {
                    res.status(400).send({ "message": dbErr.message });
                }
            }
        });
    } catch (err) {
        console.log(err);
    }
};

const Login = async (req, res) => {
    let userCred = req.body;
    try {
        let data = await userModel.findOne({ email: userCred.email });
        if (!data) {
            return res.status(404).send({ "message": "User not Found" });
        }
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
    } catch (err) {
        console.log(err);
    }
};

const getAllUsers = async (req, res) => {
    try {
        let data = await userModel.find();
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" });
    }
};

module.exports = { Register, Login, getAllUsers };
