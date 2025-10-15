const express = require("express");
const cors = require("cors");
const os = require("os");
const http = require("http");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const server = http.createServer(app);
server.on("request", (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});

const productRoutes = require("./routes/products");
app.use("/products", productRoutes);

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🖥️ System Info:`);
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU Cores: ${os.cpus().length}`);
});
