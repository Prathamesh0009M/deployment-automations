const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("CI/CD Working!");
});

// About Route
app.get("/about", (req, res) => {
    res.send("This is the About Page.");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});