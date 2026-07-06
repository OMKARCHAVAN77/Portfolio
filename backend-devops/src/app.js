const express = require("express");

const projectRoutes = require("./routes/project.routes");

const app = express();

app.use(express.json());

app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => {
    res.send("Backend Server is Running...");
});

module.exports = app;