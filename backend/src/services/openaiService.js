// backend/src/services/openaiService.js
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Use a lightweight model; you can change it if you want
const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";

/**
 * Helper to call OpenAI and parse JSON from the response text.
 * We DO NOT use response_format here because it's deprecated in the SDK version you're on.
 */
async function callOpenAiJson(prompt) {
  const response = await openai.responses.create({
    model: MODEL,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: prompt,
          },
        ],
      },
    ],
  });

  const text = response.output[0].content[0].text;

  try {
    return JSON.parse(text);
  } catch (err) {
    console.warn("Failed to parse JSON from OpenAI, returning raw text:", text);
    return { raw: text };
  }
}

/**
 * Citizen agent message generator.
 * Returns: { email, sms, tweet, report }
 */
async function generateCitizenMessages({ city, aqi, threshold }) {
  const prompt = `
You are "Health Sarthi", an Indian public health communication assistant.

VERY IMPORTANT:
- Respond with a SINGLE JSON object.
- Do NOT include any explanation or extra text.
- JSON keys must be exactly: "email", "sms", "tweet", "report".

Generate an object with 4 fields:

- "email": a clear, calm alert email for citizens of ${city} explaining that AQI is ${aqi}, threshold is ${threshold}, 
           health risks, and 5–6 precise precautions.
- "sms": a very short SMS alert, <= 160 characters, simple Hindi-English mix allowed.
- "tweet": a concise tweet for the city-level official account, with AQI value, city name and 2 key precautions. No hashtags except #HealthSarthi.
- "report": a short plain-text situation report (3–5 paragraphs) summarizing AQI status, risk groups, and recommended city-level measures.

Example ONLY for shape (do not reuse the content):

{
  "email": "...",
  "sms": "...",
  "tweet": "...",
  "report": "..."
}
`;

  const data = await callOpenAiJson(prompt);

  return {
    email:
      data.email ||
      `Air quality alert for ${city}. AQI is ${aqi}. Please limit outdoor activity and wear masks if you go outside.`,
    sms:
      data.sms ||
      `Health Sarthi alert: AQI in ${city} is ${aqi} (above ${threshold}). Stay indoors, wear mask outdoors.`,
    tweet:
      data.tweet ||
      `Health Sarthi alert for ${city}: AQI is ${aqi}, above safe threshold ${threshold}. Limit outdoor activity and use masks. #HealthSarthi`,
    report:
      data.report ||
      data.raw ||
      `AQI in ${city} is ${aqi}, above threshold ${threshold}. Citizens should reduce outdoor exposure and follow mask/ventilation guidance.`,
  };
}

/**
 * Hospital surge planning advice generator.
 * Returns plain markdown text string.
 */
async function generateHospitalAdvice({ city, aqi, threshold, upcomingContext }) {
  const contextText =
    upcomingContext && upcomingContext.trim().length > 0
      ? `There is an upcoming context/event: "${upcomingContext}".`
      : "There is no special festival or event context.";

  const prompt = `
You are "Health Sarthi", an AI assistant that helps hospitals in India plan for air-quality-related surges.

City: ${city}
Current AQI: ${aqi}
Safety threshold: ${threshold}
Context: ${contextText}

Generate a detailed but concise markdown plan with these sections:

1. **Risk Assessment** – explain what this AQI level means clinically (esp. for respiratory and cardiac cases).
2. **Expected Surge in Cases** – 4–6 bullet points on likely patient trends (OPD, ER, ICU, pediatrics, elderly, asthma/COPD).
3. **Staffing & Duty Planning** – 5–7 bullet points on how to adjust staffing, shifts, and backup rosters.
4. **Bed, Oxygen & Equipment Planning** – 5–7 bullet points on beds, oxygen, nebulizers, BiPAP/ventilators, N95 stock etc.
5. **Triage & Clinical Protocols** – 4–6 bullet points on triage priorities and fast-track for high-risk groups.
6. **Prevention & Communication** – 4–6 bullet points on how hospital should inform citizens, local authorities, and staff.

Use clear markdown (headings + bullet lists). No JSON, no code fences, just markdown text.
`;

  const response = await openai.responses.create({
    model: MODEL,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: prompt,
          },
        ],
      },
    ],
  });

  const text = response.output[0].content[0].text;
  return text;
}

module.exports = {
  generateCitizenMessages,
  generateHospitalAdvice,
};
