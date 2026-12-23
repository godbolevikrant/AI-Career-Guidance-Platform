const router = require('express').Router();
const c = require('../controllers/student.controller');
const { protect } = require('../middleware/auth.middleware');
router.use(protect);
router.get('/profile', c.getProfile);
router.put('/profile', c.saveProfile);
module.exports = router;
