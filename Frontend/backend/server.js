const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_DB_URI).then(() => console.log("MongoDB connected")).catch(err => console.error(err));
mongoose.connection.once("open", () => {
    console.log("Connected to DB:", mongoose.connection.name);
});

app.use("/api/recommend", require("./routes/recommendations"));

app.listen(5000, () => {
    console.log("Server running on port 5000");

})
