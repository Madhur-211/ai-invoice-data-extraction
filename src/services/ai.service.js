require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function extractFieldsWithAI(text) {
  const prompt = `
You are an API that extracts structured data from invoices.

Return ONLY valid JSON.

{
  "invoice_number": "",
  "date": "",
  "vendor": "",
  "amount": 0,
  "confidence": {
    "invoice_number": 0.0,
    "date": 0.0,
    "vendor": 0.0,
    "amount": 0.0
  }
}

Return confidence values depending on certainty.

Invoice text:
${text}
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return JSON.parse(response.choices[0].message.content);
}

module.exports = { extractFieldsWithAI };
