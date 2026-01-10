const express = require("express");
const {
  register,
  login,
  getCurrentUser,
} = require("../controllers/auth.controller");
const authRequired = require("../middlewares/authRequired");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authRequired, getCurrentUser);
module.exports = router;
