require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// DB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// routes
app.get('/api/test', (req, res) => {
  res.json({ message: "API working" });
});

app.post('/api/data', (req, res) => {
  res.json({ data: req.body });
});

app.delete('/api/delete/:id', (req, res) => {
  res.json({ id: req.params.id });
});

module.exports = app;