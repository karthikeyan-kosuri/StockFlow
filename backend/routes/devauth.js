const { isArrowFunction } = require("typescript");
const { signup, login, logout, checkauth, createUser } = require("../controllers/devauthController");
const {checkauth2}=require('../middleware/checkauth');
const router = require("express").Router();

//routes
router.post('/signup',signup)
router.post('/login',login)
router.get('/logout',logout)
router.get('/checkauth',checkauth)
router.post('/create-user',checkauth2,createUser);

module.exports=router;
