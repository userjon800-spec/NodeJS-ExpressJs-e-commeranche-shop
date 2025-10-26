import { Router } from "express";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import { generate_JWT_Token } from "../services/token.js";

// bu kutubxona bizga parollarni hash lashda yordam beradi
let router = Router();
// router bu bizga kerakli method get, post, use, param kabi methodlari olib kelib beradi
router.get("/login", (req, res) => {
  if (req.cookies.token) {
    res.redirect("/");
    return;
  }
  res.render("login", {
    title: "Login | Javohir",
    isLogin: true,
    loginError: req.flash("loginError"),
  });
  // res.sendFile(path.join(__dirname, "views", "about.html")); // bu esa expess ma'lumotni chiqarish usuli
  // res.send("bu ham ma'lumotni chiqarish usuli faqat bu ishalab tursa yuqoridagilar ishlamaydi")
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
});
router.get("/register", (req, res) => {
  if (req.cookies.token) {
    res.redirect("/");
    return;
  }
  res.render("register", {
    title: "Register | Javohir",
    isAuth: true,
    registerError: req.flash("registerError"),
  });
  // res.sendFile(path.join(__dirname, "views", "about.html")); // bu esa expess ma'lumotni chiqarish usuli
  // res.send("bu ham ma'lumotni chiqarish usuli faqat bu ishalab tursa yuqoridagilar ishlamaydi")
});
router.post("/login", async (req, res) => {
  let { email, password } = req.body;
  if (!email || !password) {
    req.flash("loginError", "Xatoo !!!");
    res.redirect("/login");
    return;
  }
  let existUser = await User.findOne({ email });
  if (!existUser) {
    req.flash("loginError", "User not found (undefined)");
    res.redirect("/login");
    // throw new Error("User not found (undefined)")
    return;
  }
  let isPassEqual = await bcrypt.compare(password, existUser.password);
  if (!isPassEqual) {
    req.flash("loginError", "Xato parol !!!");
    res.redirect("/login");
    return;
  }
  let token = generate_JWT_Token(existUser._id);
  res.cookie("token", token);
  res.redirect("/");
});
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    req.flash("registerError", "INputlarni oxirgacha to'ldir");
    res.redirect("/register");
    return;
  }
  let condidate = await User.findOne({ email });
  if (condidate) {
    req.flash("registerError", "Bunday email foydalanuvchi allaqachon bor");
    res.redirect("/register");
    return;
  }
  let hashedPassword = await bcrypt.hash(password, 10);
  let userData = {
    fullname: name,
    email: email,
    password: hashedPassword,
  };
  let user = await User.create(userData);
  let token = generate_JWT_Token(user._id);
  res.cookie("token", token);
  res.redirect("/");
});

export default router;
