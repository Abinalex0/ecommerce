const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth =require('../middlewares/auth')

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/logout",userController.logout)
router.get("/check-auth", userController.checkAuth);



module.exports = router;
