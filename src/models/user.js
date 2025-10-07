import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userName: String,
  email: String,
  password: String,
  address: String,
});

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
