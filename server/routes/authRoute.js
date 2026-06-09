const express = require ('express')
const {register, login, UpdateProfile, deleteProfile} = require ("../controllers/authController");
const router = express.Router();
const {  authenticatedUser} = require("../middleware/authMiddleware");


router.post("/register", register);
router.post("/login", login);
router.put("/Update/:id",UpdateProfile)
router.delete("/me", authenticatedUser, deleteProfile);
module.exports= router;