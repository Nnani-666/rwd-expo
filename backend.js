const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let cart = [];

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.post("/cart", (req, res) => {
  cart.push(req.body);
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
