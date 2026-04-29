const express = require("express");
const app = express();
const port = 8888;

const exerciseController = require("./controller/exercise");
const trainingController = require("./controller/training");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("FitLog Backend běží!");
});

app.use("/training", trainingController);
app.use("/exercise", exerciseController);

app.listen(port, () => {
  console.log(`Server FitLog naslouchá na portu ${port}`);
});
