const client = require("prom-client");
const dotenv = require("dotenv");
const express = require("express");
const { requestDurationMiddleware, requestCountMiddleware, activeRequestsMiddleware } = require("./middleware/index");
// environment variables
dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();

// Prometheus Middleware
app.use(requestDurationMiddleware);
app.use(requestCountMiddleware);
app.use(activeRequestsMiddleware);

// Routes
app.get("/", (req, res) => {
  return res.json({
    message: "Prometheus Node.js Example",
    detail: "Visit /users or /cpus to see the metrics in action.",
  });
});

app.get("/users", (req, res) => {
  let count = 0;
  for (let i = 0; i < 100000; i++) {
    count++;
  }
  return res.json({ message: "🚀", count });
});

app.get("/cpus", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 10000));
  return res.send("working...");
});

// Prometheus metrics endpoint
app.get("/metrics", async(req, res) => {
  const metrics = await client.register.metrics(); 
  res.set("Content-Type", client.register.contentType);
  res.send(metrics);
});

app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});
