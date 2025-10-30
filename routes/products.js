import { Router } from "express";
import Products from "../models/products.js";
import auth from "../middleware/auth.js";
import users from "../middleware/user.js";
let router = Router();
router.get("/", users, async (req, res) => {
  let proudcts = await Products.find().lean();
  res.render("index", {
    title: "Boom shop | Javohir",
    proudcts: proudcts.reverse(),
    userId: req.userId ? req.userId.toString() : null,
  });
  // res.sendFile(path.join(__dirname, "views", "index.html"));  // bu esa expess ma'lumotni chiqarish usuli
  // res.send("bu ham ma'lumotni chiqarish usuli faqat bu ishalab tursa yuqoridagilar ishlamaydi")
});
router.get("/products", users, async (req, res) => {
  let user = req.userId ? req.userId.toString() : null;
  let myProducts = await Products.find({ user }).populate("user").lean();
  res.render("products", {
    title: "Products | Javohir",
    isProducts: true,
    myProducts,
  });
});
router.get("/add", auth, (req, res) => {
  res.render("add", {
    title: "Add Products",
    isAdd: true,
    error_Add_Products: req.flash("error_Add_Products"),
  });
});
router.post("/add-products", users, async (req, res) => {
  let { title, description, img, price } = req.body;
  if (!title || !description || !img || !price) {
    req.flash("error_Add_Products", "Ma'lumotlarni oxirgacha to'ldir");
    res.redirect("/add");
    return;
  }
  await Products.create({ ...req.body, user: req.userId });
  res.redirect("/");
});
router.get("/product/:id", async (req, res) => {
  let id = req.params.id;
  let product = await Products.findById(id).populate("user").lean();
  res.render("product", {
    product: product,
    errorEditProduct: req.flash("errorEditProduct"),
  });
});
router.get("/edit/:id", async (req, res) => {
  let id = req.params.id;
  let product = await Products.findById(id).populate("user").lean();
  res.render("edit", {
    product: product,
  });
});
router.post("/edit/:id", async (req, res) => {
  let { title, description, img, price } = req.body;
  let id = req.params.id;
  if (!title || !description || !img || !price) {
    req.flash("errorEditProduct", "Ma'lumotlarni oxirgacha to'ldir");
    res.redirect(`/edit/${id}`);
    return;
  }
 let pro = await Products.findByIdAndUpdate(id, req.body, { new: true });
 console.log(pro);
  res.redirect("/products");
});
router.post("/delete/:id", async (req, res) => {
  let id = req.params.id;
  await Products.findByIdAndDelete(id);
  res.redirect("/");
});
export default router;