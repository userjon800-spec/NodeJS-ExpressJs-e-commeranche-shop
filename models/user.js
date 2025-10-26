import { Schema, model } from "mongoose";

let UserSchema = new Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

let User = model("User", UserSchema);

export default User;
