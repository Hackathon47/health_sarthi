// backend/src/services/smsService.js
const twilio = require("twilio");

let twilioClient = null;

function getTwilioClient() {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env;

  // If Twilio is not configured, just skip SMS (don’t crash app)
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN) {
    console.warn("Twilio config missing – SMS alerts will be skipped.");
    return null;
  }

  if (!twilioClient) {
    twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  }
  return twilioClient;
}

function normalizePhone(phone) {
  const trimmed = String(phone || "").trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("+")) return trimmed;

  // assume Indian mobile if 10 digits
  if (trimmed.length === 10) {
    return "+91" + trimmed;
  }
  return trimmed;
}

async function sendSms(toNumber, message) {
  const client = getTwilioClient();
  if (!client) return; // silently skip if Twilio not configured

  const from = process.env.TWILIO_FROM_NUMBER;
  if (!from) {
    console.warn("TWILIO_FROM_NUMBER missing – SMS not sent.");
    return;
  }

  const to = normalizePhone(toNumber);
  if (!to) return;

  try {
    await client.messages.create({
      body: message,
      from,
      to,
    });
  } catch (err) {
    console.error("Twilio SMS error:", err.message);
  }
}

module.exports = {
  sendSms,
};
