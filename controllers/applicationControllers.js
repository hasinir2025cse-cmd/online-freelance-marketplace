const applicationModel = require('../models/applicationSchema');

const applyProject = async (req, res) => {
    let applicationData = req.body;
    try {
        let data = await applicationModel.create(applicationData);
        res.status(201).send({ "message": "Application Submitted Successfully", "data": data });
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
};

const getMyApplications = async (req, res) => {
    let freelancerId = req.params.id;
    try {
        let data = await applicationModel.find({ freelancerId: freelancerId }).populate('freelancerId').populate('projectId');
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
};

const getProjectApplications = async (req, res) => {
    let projectId = req.params.projectId;
    try {
        let data = await applicationModel.find({ projectId: projectId }).populate('freelancerId').populate('projectId');
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
};

const updateApplicationStatus = async (req, res) => {
    let appId = req.params.id;
    let { status } = req.body;
    try {
        let data = await applicationModel.findByIdAndUpdate(appId, { status: status }, { new: true });
        res.status(200).send({ "message": "Application Status Updated", "data": data });
    } catch (err) {
        res.status(500).send({ "message": "Failed to Update Status" });
    }
};

module.exports = { applyProject, getMyApplications, getProjectApplications, updateApplicationStatus };
