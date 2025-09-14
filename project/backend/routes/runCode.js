// routes/runCode.js
import express from "express";
import fetch from "node-fetch"; // npm i node-fetch

const router = express.Router();

router.post("/run-code", async (req, res) => {
  try {
    const { source_code, language, stdin } = req.body;

    if (!source_code || !language) {
      return res.status(400).json({ error: "Code or language missing" });
    }

    const pistonRes = await fetch("https://emkc.org/api/v2/piston/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language,
        source: source_code,
        stdin: stdin || "",
      }),
    });

    if (!pistonRes.ok) {
      const text = await pistonRes.text();
      console.error("Piston API returned error:", text);
      return res.status(500).json({ error: "Piston API execution failed: " + text });
    }

    const result = await pistonRes.json();

    res.json(result);
  } catch (err) {
    console.error("Error running code:", err);
    res.status(500).json({ error: "Code execution failed: " + err.message });
  }
});

export default router;
