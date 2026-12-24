const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

router.get("/login", (req, res) => {
  if (req.session.isAdmin) return res.redirect("/admin/products");
  res.render("admin/login", { title: "Admin login | Ray-Ban" });
});

router.post("/login", (req, res) => {
  if (req.body.password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("admin/login", {
      title: "Admin login | Ray-Ban",
      error: ["Wrong password"],
    });
  }
  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

router.use(requireAdmin);

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

router.get("/products", (req, res) => {
  res.render("admin/products", { title: "Admin | Ray-Ban" });
});

module.exports = router;
