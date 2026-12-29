const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Railway runs behind a proxy. Trust only the proxy hop used by the deployment.
app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/continue", (req, res) => {
  if (req.body.consent !== "yes") {
    return res.status(400).send("Consent is required to continue.");
  }

  const ip = req.ip;
  console.log(`[CONSENTED VISIT] IP: ${ip} | Time: ${new Date().toISOString()}`);

  return res.redirect(302, "https://discord.com/login");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
