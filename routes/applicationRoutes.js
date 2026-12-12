const express = require('express');
const router = express.Router();
const { applyProject, getMyApplications, getProjectApplications, updateApplicationStatus } = require('../controllers/applicationControllers');
const { verifyToken, clientOrAdmin } = require('../middlewares/authMiddleware');

router.post('/apply', verifyToken, applyProject);
router.get('/my/:id', verifyToken, getMyApplications);
router.get('/project/:projectId', verifyToken, clientOrAdmin, getProjectApplications);
router.put('/status/:id', verifyToken, clientOrAdmin, updateApplicationStatus);

module.exports = router;
