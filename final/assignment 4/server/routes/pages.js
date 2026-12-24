const express = require("express");
const pages = require("../controllers/pageController");

const router = express.Router();

router.get("/", pages.home);
router.get("/sunglasses", pages.sunglasses);
router.get("/products/:id", pages.product);
router.get("/cart", pages.cart);
router.get("/checkout", pages.checkout);
router.get("/login", pages.login);
router.get("/register", pages.register);

module.exports = router;
