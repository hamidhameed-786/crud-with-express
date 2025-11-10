import usersModel from "../models/userdata.model.js";
export const defaultHome = (req, res) => {
  res.send("Hello Express");
};
export const showUsers = async (req, res) => {
  const userResult = await usersModel.find();
  res.render("show_users", { title: "Users Record", userResult });
};
export const updateData = async (req, res) => {
  const userResult = await usersModel.findById(req.params.id);
  res.render("update_data", { title: "users record", userResult });
};
export const update = async (req, res) => {
  const { username, email, phone, password, address } = req.body;
  await usersModel.findByIdAndUpdate(req.params.id, {
    username,
    email,
    phone,
    password,
    address,
  });
  res.redirect("/show_users");
};
export const deleteData = async (req, res) => {
  await usersModel.findByIdAndDelete(req.params.id);
  res.redirect("/show_users");
};
export const registerData = (req, res) => {
  res.render("register_form", { title: "Registration form" });
};
export const loginData = (req, res) => {
  res.render("login_form", { title: "LogIn Form" });
};
export const resetData = (req, res) => {
  res.render("reset_form", { title: "Reset Form" });
};
export const userData = (req, res) => {
  res.render("show_users", { title: "Reset Form" });
};
