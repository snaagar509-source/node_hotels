import express from "express";
import db from "./db.js";
import personRoutes from "./routes/personRoutes.js"; 
import menuRoutes from "./routes/menuRoutes.js";

const app = express();
// Welcome route
app.get("/", (req, res) => {
  res.send("Welcome to my hotel, how can I help you?");
});


app.use("/person", personRoutes);
app.use("/menu",menuRoutes)

app.listen(3000, () => {
  console.log("Server is working on http://localhost:3000");
});
