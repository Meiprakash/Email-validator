import emailValidation from "./Validations/emailValidation.js";
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// BULK Email Validation
app.post("/validate-bulk", async (req, res) => {
  try {
    const { emails } = req.body;

    if (!emails || !Array.isArray(emails)) {
      return res.status(400).send({ error: "Emails must be an array" });
    }

    const results = [];

    for (const email of emails) {
      const emailStatus = await emailValidation(email);
      results.push({
        email,
        ...emailStatus,
      });
    }

    res.send({ results });
  } catch (error) {
    console.log("Error during bulk validation:", error);
    res.status(500).send({ error: "Server error while bulk validation" });
  }
});

app.listen(3000,"0.0.0.0", () => {
  console.log("Bulk Email Validator running on port 3000");
});
