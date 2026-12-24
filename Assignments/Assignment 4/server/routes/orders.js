const express = require("express");
const controller = require("../controllers/orderController");
const verifyToken = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyToken, controller.create);

module.exports = router;
