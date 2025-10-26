import jwt from "jsonwebtoken";
let generate_JWT_Token = (id) => {
  let access_Token = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
  return access_Token;
};


export { generate_JWT_Token };
