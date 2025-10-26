export default function (req, res, next) {
  res.locals.token = true;
  let isAuth = req.cookies.token ? true : false;
  next();
}
