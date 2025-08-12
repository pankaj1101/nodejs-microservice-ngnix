const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const userRoutes = require(".//routes/user.routes");

const app = express();
app.use(bodyParser.json());

// mongoose
//   .connect("mongodb://localhost:27017/users")
//   .then(() => {
//     console.log("Connected to mongodb");
//   })
//   .catch((e) => {
//     console.log(e);
//   });
mongoose
  .connect("mongodb://mongo:27017/users")
  .then(() => {
    console.log("Connected to mongodb");
  })
  .catch((e) => {
    console.log(e);
  });

app.use("/api/user", userRoutes);

const PORT = 5000;
app.listen(PORT, (_) => {
  console.log("user Service Started");
});
