const { Router } = require("express");
const { signup,login, logout } = require("../controllers/authController");
const { checkauth } = require("../middleware/checkauth");
const router = Router();

//routes
router.put("/signup", signup);
router.post("/login", login);
router.get('/checkauth',checkauth)
router.get('/logout',logout)
module.exports=router