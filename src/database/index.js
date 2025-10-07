import mongoose from "mongoose";

export function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("db connected succsfully"))
    .catch((error) => console.log(error));
}
