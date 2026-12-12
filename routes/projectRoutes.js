const express = require('express');
const router = express.Router();
const { getAllProjects, searchProject, addProject } = require('../controllers/projectControllers');
const { verifyToken, clientOrAdmin } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, getAllProjects);
router.get('/:title', verifyToken, searchProject);
router.post('/add', verifyToken, clientOrAdmin, addProject);

module.exports = router;
