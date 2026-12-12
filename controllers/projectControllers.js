const projectModel = require('../models/projectSchema');

const getAllProjects = async (req, res) => {
    try {
        let data = await projectModel.find();
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed to Load" });
    }
};

const searchProject = async (req, res) => {
    let projectTitle = req.params.title;
    try {
        let data = await projectModel.find({ title: { $regex: projectTitle, $options: 'i' } });
        if (!data || data.length === 0) {
            return res.status(404).send({ "message": "Project Not Found" });
        }
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
};

const addProject = async (req, res) => {
    let projectData = req.body;
    try {
        let data = await projectModel.create(projectData);
        res.status(201).send({ "message": "New Project Added Successfully", "data": data });
    } catch (err) {
        res.status(500).send({ "message": "Failed to Add Project", "error": err.message });
    }
};

module.exports = { getAllProjects, searchProject, addProject };
