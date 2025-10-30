import jwt from "jsonwebtoken";
import User from "../models/user.js";

export default async function (req, res, next) {
  const token = req.cookies && req.cookies.token;
  if (!token) {
    res.redirect("/login");
    return;
  }
  let decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId || decoded.id;
  let user = await User.findById(userId);
  req.userId = user._id;
  
  next();
}
