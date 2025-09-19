const express = require("express");
const basicAuth = require("basic-auth");
const path = require("path");

const app = express();

// replace with env vars in production
const USERNAME = process.env.SITE_USER || "admin";
const PASSWORD = process.env.SITE_PASS || "secret123";

function auth(req, res, next) {
  const user = basicAuth(req);
  if (user && user.name === USERNAME && user.pass === PASSWORD) {
    return next();
  }
  res.set("WWW-Authenticate", 'Basic realm="Products"');
  res.status(401).send("Authentication required.");
}

app.use(auth); // protect everything
app.use(express.static(path.join(__dirname, "public")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
