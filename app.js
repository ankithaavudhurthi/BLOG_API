const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const userRoute = require("../Nodejs/routes/user");
const catRoute = require("../Nodejs/routes/category");
const blogRoute = require("../Nodejs/routes/blog");
const commentRoute = require("../Nodejs/routes/comments");

mongoose
  .connect(
    "mongodb+srv://sbs:Ankitha_212921@cluster0.dgdpizl.mongodb.net/?appName=Cluster0",
  )
  .then((res) => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });

app.use("/user", userRoute);
app.use("/category", catRoute);
app.use("/blog", blogRoute);
app.use("/comments", commentRoute);

app.use((req, res) => {
  res.status(404).json({
    msg: "bad request",
  });
});

module.exports = app;
