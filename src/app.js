const express = require('express');
const noteRoutes = require("./routes/notes.route");

const app = express();

app.use(express.json());

app.use("/notes",noteRoutes);

module.exports = app;