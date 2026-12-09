# BMI Calculator — Node.js & Express

**Name:** Sanzhar Kadyrov
**Group:** SE-2514

## Objective
Build a simple BMI calculator web service with Node.js and Express that takes the user's weight and height, calculates BMI on the server and shows the result on the page.

## Step 1. Project setup
Created a new folder, initialized the project with `npm init -y` and installed Express with `npm install express`.

![Setup](screenshots/setup.png)

## Step 2. Express server
Created `app.js`, connected Express and started the server on port 3000.

![Server](screenshots/server.png)

## Step 3. Middleware
Added `express.urlencoded({ extended: true })` so form data is available in `req.body`, and `express.static("public")` to serve the CSS file.

![Code](screenshots/code.png)

## Step 4. Routes
- **GET /** — sends the HTML form (`public/index.html`).
- **POST /calculate-bmi** — reads weight and height from `req.body`, validates them and calculates BMI.

Server-side validation checks that both values are present, are finite numbers and are greater than 0.

![Form](screenshots/form.png)

## Step 5. BMI calculation and result
Formula: `BMI = weight (kg) / height² (m)`. Height is entered in cm and converted to meters.

| Category | BMI range | Color |
|---|---|---|
| Underweight | < 18.5 | Blue |
| Normal | 18.5 – 24.9 | Green |
| Overweight | 25 – 29.9 | Yellow |
| Obese | ≥ 30 | Red |

![Underweight](screenshots/underweight.png)
![Normal](screenshots/normal.png)
![Overweight](screenshots/overweight.png)
![Obese](screenshots/obese.png)

## Step 6. User interface
Styled the form with CSS in a minimal design: thin lines, large inputs, no shadows. The result is color-coded by category. Client-side JavaScript checks the inputs before sending and shows an alert if they are empty or not positive.

![Alert](screenshots/alert.png)

## How to run

npm install
node app.js

Open http://localhost:3000

## Summary
In this assignment I learned how to set up an Express server, create GET and POST routes, read form data with middleware and validate input on both client and server. The main issue I ran into was entering height in cm while the formula needs meters, so I added a conversion on the server.