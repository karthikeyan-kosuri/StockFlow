const { Router } = require("express");
const { signup,login, checkauth, logout } = require("../controllers/authController");
const router = Router();

//routes
router.put("/signup", signup);
router.post("/login", login);
router.get('/checkauth',checkauth)
router.get('/logout',logout)
module.exports=router