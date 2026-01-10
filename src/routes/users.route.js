const express = require("express");
const { getAll, getOne, search } = require("../controllers/user.controller");
const router = express.Router();
router.get("/", getAll);
router.get("/:id", getOne);
router.get("/search", search);
module.exports = router;
