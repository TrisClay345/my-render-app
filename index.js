const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from Node.js on Render! \n\n\n\nThis is an update, I wasn't here before...");
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})