const router= require('express').Router();
const {getUsers}=require('../controllers/usersController');
const { checkauth } = require('../middleware/checkauth');

router.get('/get-users',checkauth,getUsers)

module.exports=router;