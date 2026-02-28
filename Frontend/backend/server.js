const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://harshjaa892:speeddemonking@cluster0.2qjiqt3.mongodb.net/Desk-Planner_DB?appName=Cluster0").then(() => console.log("MongoDB connected")).catch(err => console.error(err));
mongoose.connection.once("open", () => {
    console.log("Connected to DB:", mongoose.connection.name);
});

app.use("/api/recommend", require("./routes/recommendations"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
})