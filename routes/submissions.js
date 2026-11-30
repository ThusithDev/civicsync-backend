const express = require('express');
const router = express.Router();
const submissionController = require('../controllers/submissionController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Citizens submit forms (officers can also submit if needed)
router.post(
    '/',
    protect,
    authorizeRoles('citizen', 'village_officer', 'local_govt'),
    submissionController.createSubmission
);

// Only village officers and local government officials can review/update workflow states
router.patch(
    '/:id/status',
    protect,
    authorizeRoles('village_officer', 'local_govt'),
    submissionController.updateSubmissionStatus
);

// Only local government officials can issue final approvals or archive records
router.patch(
    '/:id/final-approve',
    protect,
    authorizeRoles('local_govt'),
    submissionController.finalApproveSubmission
);

module.exports = router;