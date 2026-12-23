const router=require('express').Router();
const c=require('../controllers/admin.controller');
const {protect,adminOnly}=require('../middleware/auth.middleware');
router.use(protect,adminOnly);
router.get('/overview',c.overview);
router.get('/students',c.students);
module.exports=router;
