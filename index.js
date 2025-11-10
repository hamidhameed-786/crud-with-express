//index variable
// data base connection and download monogodb shell download as msi make file in c drive and write cmd mongosh
//usersdata is database
import userRouter from "./routes/usersdata.routes.js";
import mongodb from "./config/dbconnection.js";
import express from "express";
const app = express();
const port = 3000;
app.listen(port, (req, res) => {
  console.log(`server run ${port}`);
});
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use("/", userRouter);
//database connection callback
mongodb();
//express connection callback

// npm install mongoose open mongo db compass address 27017 know as mvc
