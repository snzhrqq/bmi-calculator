const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});


app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height) / 100; // см -> м


  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.send(`
      <link rel="stylesheet" href="/style.css">
      <div class="card">
        <p class="result invalid">Please enter valid positive numbers!</p>
        <a href="/">Go back</a>
      </div>
    `);
  }

  const bmi = weight / (height * height);

  let category;
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="card">
      <h1>Your result</h1>
      <div class="result ${category.toLowerCase()}">
        <p>BMI: <strong>${bmi.toFixed(1)}</strong></p>
        <p>Category: <strong>${category}</strong></p>
      </div>
      <a href="/">Calculate again</a>
    </div>
  `);
});


app.use(express.static("public"));

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});