const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const stockRoutes = require("./routes/stock");

app.use("/api/stocks", stockRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});