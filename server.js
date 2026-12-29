const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/continue", (req, res) => {
    if (req.body.consent !== "yes") {
        return res.status(400).send("Consent required.");
    }

    const ip = req.get("X-Real-IP") || req.ip;

    console.log("Visitor IP:", ip);
    console.log("Time:", new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata"
    }));

    res.redirect(302, "https://discord.com/login");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
