const express = require("express");
const { registerUser, loginUser } = require("../controller/UserController");
const authMiddleware = require("../middleware/AuthMiddleWare");
const router = express.Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", authMiddleware, (req, res) => {
    res.json({message: "Protected route accessed!", userId: req.user});
});
module.exports = router;