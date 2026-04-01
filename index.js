const express = require("express");
const app = express();

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Server is working ✅");
});

// Login route
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "test@gmail.com" && password === "1234") {
        res.json({ message: "Login Successful ✅" });
    } else {
        res.status(401).json({ message: "Invalid Credentials ❌" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});


