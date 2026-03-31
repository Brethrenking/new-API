require("dotenv").config();
const express = require('express');
const app  = express()
app.use(express.json());

app.get('/', (req, res) => {
  res.send("Todo API IS ready")
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`api is running ${PORT}`);
});