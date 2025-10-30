import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
// xozirda cookieParser va session mongoDB o'zida ishlatilinmaydi ularni alohida qilib yuklab olish kerak
import AuthRoutes from "./routes/auth.js";
import ProductsRoutes from "./routes/products.js";
import varMiddleWare from "./middleware/var.js";
import { create } from "express-handlebars";
import mongoose from "mongoose";
// bu kutubxona mongoDb ishlatishda vositachi yokida ko'prik vazifasini bajaradi
import flash from "connect-flash";
// bu bizga input validation-larini boshqarishga yordam beradi
import * as dotenv from "dotenv";
import userMiddleware from "./middleware/user.js";
// middleware
import hbsHelper from "./utils/index.js";
// import path, { dirname } from "path";
// import { fileURLToPath } from "url";
// __dirname & __filename
dotenv.config();
// let __filename = fileURLToPath(import.meta.url);
// let __dirname = dirname(__filename);
// agar package.json dagi type: 'module' ga o'zgartirsak require bilan emas import export bilan ishlash kerak bo'ladi bunda esa __dirname va __filename node ko'rsatmay qo'yadi biz bu yerda ularni o'zimiz yasab olamiz
let app = express();
let hbs = create({
  defaultLayout: "main",
  extname: "hbs",
  helpers: hbsHelper,
  // bu yerda agar bu config yozilmasa ma'lumotlarni handlebars ko'rinishida yozishga to'g'ri keladi bu esa juda noqulay bu config bilan fayl nomlarini .hbs qilib keta-veramiz
});
app.engine("hbs", hbs.engine);
app.set("view engine", "hbs");
app.set("views", "./views");
app.use(express.urlencoded({ extended: true }));
// urlecoded bu input kelgan ma'lumotlarni ko'rishga yordam beradi
app.use(express.json());
app.use(cookieParser());
// bu middleware cookie Parser
app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000 },
  })
);
app.use(flash());
// flash
app.use(express.static("public"));
app.use(varMiddleWare);
// static esa bu public ichidagi hamma narsani o'zgarmaydigan qiladi agar public ichidan nimadir ishlatmoqchi bo'lsak ushbu code yozish shart
let PORT = process.env.PORT || 4100;
app.use(AuthRoutes);
app.use(ProductsRoutes);
mongoose.set("strictQuery", false);
app.use(userMiddleware);
let connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true });
    console.log("Mondo DB ishladi");
  } catch (err) {
    console.error("❌ MongoDB bilan ulanishda xato:", err.message);
  }
};
app.listen(PORT, () => {
  console.log(`Server ishlayabdi, on port: ${PORT}`);
});

connectDB();
// bu yerda handlebars kutubxonasi ishlatilingan