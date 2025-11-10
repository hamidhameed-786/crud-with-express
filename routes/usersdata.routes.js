// MVC
import express from "express";
const router = express.Router();
import {
  defaultHome,
  showUsers,
  updateData,
  update,
  deleteData,
  registerData,
  loginData,
  resetData,
  userData,
} from "../controllers/usersdata.controller.js";
//routes

router.get("/", defaultHome);
router.get("/show_users", showUsers);

router.get("/update_data/:id", updateData);

router.post("/update/:id", update);

router.get("/delete_data/:id", deleteData);

router.get("/register", registerData);
router.get("/login", loginData);
router.get("/reset", resetData);
router.get("/user", userData);
export default router;
