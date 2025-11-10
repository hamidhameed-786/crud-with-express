//gui mode mongodb and cli mode base connect mongosh one terminal write npm start and 2nd terminal write mongosh
import mongoose from "mongoose";
const userSchema = mongoose.Schema({
  username: {
    type: String,
  },

  email: {
    type: String,
  },
  password: {
    type: String,
  },
  phone: {
    type: String,
  },
});
//userData model variable for
const userData = mongoose.model("userData", userSchema, "users");
export default userData;
// here is users is collection in db
