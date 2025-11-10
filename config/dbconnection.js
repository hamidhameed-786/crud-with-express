import mongoose from "mongoose";
const mongodb = () => {
  mongoose.connect("mongodb://localhost:27017/userdata").then(() => {
    console.log("database connected");
  });
};
export default mongodb;
