const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.post("/create-order", (req, res) => {
  const { amount } = req.body;
  res.json({
    success: true,
    amount,
    message: "Order created (dummy)"
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:3000");
});
