import { Router } from "express";
let router = Router();

router.get("/", (req, res) => {
  res.render("index",{
    title: "Boom shop | Javohir",
  });
  // res.sendFile(path.join(__dirname, "views", "index.html"));  // bu esa expess ma'lumotni chiqarish usuli
  // res.send("bu ham ma'lumotni chiqarish usuli faqat bu ishalab tursa yuqoridagilar ishlamaydi")
});

router.get("/products", (req, res) => {
  res.render("products",{
    title: "Products | Javohir",
    isProducts: true,
  });
  // res.sendFile(path.join(__dirname, "views", "about.html")); // bu esa expess ma'lumotni chiqarish usuli
  // res.send("bu ham ma'lumotni chiqarish usuli faqat bu ishalab tursa yuqoridagilar ishlamaydi")
});
router.get("/add", (req, res) => {
  res.render("add",{
    title: "Add Products",
    isAdd: true,
  });
});
router.post("/add-products", (req, res) => {
  res.redirect("/")
});

export default router