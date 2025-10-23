const { signup, login, logout, checkauth } = require("../controllers/devauthController");

const Router = require("express").Router;

const router=Router();

//routes
router.post('/signup',signup)
router.post('/login',login)
router.get('/logout',logout)
router.get('/checkauth',checkauth)

module.exports=router;
