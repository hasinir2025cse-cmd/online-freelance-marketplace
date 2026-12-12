const jwt = require('jsonwebtoken');
require('dotenv').config();

function verifyToken(req, res, next) {
    let auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).send({ "message": "Unauthorized User" });
    }
    let token = auth.split(" ")[1];
    if (!token) {
        return res.status(401).send({ "message": "Unauthorized User" });
    }
    jwt.verify(token, process.env.secret_Key, (err, success) => {
        if (success) {
            req.user = success;
            next();
        } else {
            res.status(401).send({ "message": "Invalid Token" });
        }
    });
}

function adminOnly(req, res, next) {
    if (req.user.role != "admin") {
        return res.status(401).send({ "message": "Only Admins Are Allowed" });
    }
    next();
}

function clientOrAdmin(req, res, next) {
    if (req.user.role != "client" && req.user.role != "admin") {
        return res.status(401).send({ "message": "Only Clients or Admins Are Allowed" });
    }
    next();
}

module.exports = { verifyToken, adminOnly, clientOrAdmin };
