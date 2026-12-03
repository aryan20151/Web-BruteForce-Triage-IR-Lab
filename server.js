const express = require("express");
const fs = require("fs");
const app = express();

const LOG_FILE = "D:\\WebBruteLab\\web_auth.log";
const VALID_USERS = { admin: "SuperSecret@2026", aryan: "Aryan#1234" };

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`<h2>Corporate Portal Login</h2>
    <form method="POST" action="/login">
      Username: <input name="username"><br><br>
      Password: <input type="password" name="password"><br><br>
      <button type="submit">Login</button>
    </form>`);
});

app.post("/login", (req, res) => {
  const { username = "unknown", password = "" } = req.body;
  const ok = VALID_USERS[username] === password;
  const status = ok ? "SUCCESS" : "FAILED";
  const code = ok ? 200 : 401;
  const ts = new Date().toISOString().replace("T", " ").substring(0, 19);
  const ip = req.socket.remoteAddress.replace("::ffff:", "");
  const ua = req.headers["user-agent"] || "unknown";

  fs.appendFileSync(LOG_FILE, `${ts} src_ip=${ip} user="${username}" status=${status} http_code=${code} user_agent="${ua}"\n`);
  res.status(code).send(`Login ${status}`);
});

app.listen(3000, "127.0.0.1", () => console.log("Server running on http://127.0.0.1:3000"));
