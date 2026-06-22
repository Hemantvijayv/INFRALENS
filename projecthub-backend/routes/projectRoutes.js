const express = require('express');
const router = express.Router();
const { getAllProjects, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const upload = require('../middleware/uploadMiddleware');
const { authAdmin, authUser } = require('../middleware/auth.middleware'); // Lock imports

// 👥 User & Admin view lock (Token valid hoga, tabhi automatic city filtered data access hoga)
router.get('/', authUser, getAllProjects);

// 👑 Strict Admin Operations (Locked to Admin payload context)
router.post('/', authAdmin, upload.single('projectImage'), createProject);
router.put('/:id', authAdmin, updateProject);
router.delete('/:id', authAdmin, deleteProject);

module.exports = router;