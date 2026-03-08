const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://mongo:27017/test");

app.get("/", (req, res) => {
  res.send("Multi-container app working!");
});

app.listen(3000);