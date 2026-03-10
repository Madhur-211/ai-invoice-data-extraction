const express = require("express");
const cors = require("cors");
const extractRoutes = require("./routes/extract.routes");

const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "../frontend")));

app.use(cors());
app.use(express.json());

app.use("/extract", extractRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
