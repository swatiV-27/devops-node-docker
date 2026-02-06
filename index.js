const express = require("express");
const os = require("os");
const osu = require("os-utils");
const app = express();
const PORT = process.env.PORT || 3000;

// Home route with 5 DevOps lines
app.get("/", (req, res) => {
  osu.cpuUsage((cpuPercent) => {
    res.send(`
      <h1>Welcome to DevOps Node.js App (Dockerized)</h1>
      <p>1. Node.js Version: ${process.version}</p>
      <p>2. Hostname: ${os.hostname()}</p>
      <p>3. Platform: ${os.platform()}</p>
      <p>4. CPU Usage: ${(cpuPercent * 100).toFixed(2)}%</p>
      <p>5. Free Memory: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB</p>
    `);
  });
});

// Health check
app.get("/health", (req, res) => {
  res.send({ status: "OK", timestamp: new Date() });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`DevOps app running on http://0.0.0.0:${PORT}`);
});


