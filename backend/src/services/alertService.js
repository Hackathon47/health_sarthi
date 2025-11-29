// backend/src/services/alertService.js

const nodemailer = require("nodemailer");
const Citizen = require("../models/Citizen");
const Report = require("../models/Report");
const { getCityAqi } = require("./aqiService");
const {
  generateCitizenMessages,
  generateHospitalAdvice,
} = require("./openaiService");
const { postAlertTweet } = require("./twitterService");
const { DEFAULT_AQI_THRESHOLD } = require("../utils/constants");
const { sendSms } = require("./smsService");

// ---------- Email transporter (Gmail via app password) ----------

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP config missing in .env");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: false,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

// ---------- Citizen agent: AQI → AI text → email + SMS + tweet + report ----------

async function runCitizenAlertAgent(city) {
  // 1. Get live AQI (already scaled, e.g. 150 / 200 / 250)
  const { aqi } = await getCityAqi(city);
  const threshold = DEFAULT_AQI_THRESHOLD;

  // 2. If below threshold -> no alerts
  if (aqi < threshold) {
    return {
      triggered: false,
      aqi,
      message: `AQI for ${city} is ${aqi}, below safety threshold ${threshold}. No alerts sent.`,
      reason: "below-threshold",
    };
  }

  // 3. Find citizens in that city (only that city)
  const citizens = await Citizen.find({ city });

  if (citizens.length === 0) {
    return {
      triggered: false,
      aqi,
      message: `AQI crossed threshold but no registered citizens were found for ${city}.`,
      reason: "no-citizens",
    };
  }

  // 4. Use OpenAI to generate email, SMS, tweet, and report text
  const { email, sms, tweet, report } = await generateCitizenMessages({
    city,
    aqi,
    threshold,
  });

  // 5. Send email alerts
  let transporter = null;
  try {
    transporter = createTransporter();
  } catch (err) {
    console.warn("Email disabled:", err.message);
  }

  if (transporter) {
    const emailPromises = citizens.map((c) =>
      transporter
        .sendMail({
          from: `"Health Sarthi Alerts" <${process.env.SMTP_USER}>`,
          to: c.email,
          subject: `Air Quality Alert for ${city}`,
          text: email,
        })
        .catch((err) =>
          console.error("Email error for", c.email, ":", err.message)
        )
    );

    await Promise.all(emailPromises);
  } else {
    console.warn(
      "Email transporter not configured – skipping citizen email alerts."
    );
  }

  // 6. Send SMS alerts
  const smsPromises = citizens.map((c) => sendSms(c.phone, sms));
  await Promise.all(smsPromises);

  // 7. Post tweet alert
  try {
    await postAlertTweet(tweet);
  } catch (err) {
    console.error("Twitter error:", err.message);
  }

  // 8. Store AI-generated report in DB
  const reportDoc = await Report.create({
    city,
    aqiValue: aqi,
    alertType: "citizen",
    message: report,
  });

  return {
    triggered: true,
    aqi,
    alertText: report,
    reportId: reportDoc._id,
    message: `Alerts sent to ${citizens.length} registered citizens in ${city}.`,
    reason: "alerts-sent",
  };
}

// ---------- Hospital agent: AQI → AI surge plan + report ----------

async function runHospitalAdviceAgent(city, upcomingContext) {
  const { aqi } = await getCityAqi(city);
  const threshold = DEFAULT_AQI_THRESHOLD;

  const adviceText = await generateHospitalAdvice({
    city,
    aqi,
    threshold,
    upcomingContext,
  });

  const report = await Report.create({
    city,
    aqiValue: aqi,
    alertType: "hospital",
    message: adviceText,
    suggestedActions: upcomingContext || "",
  });

  return {
    aqi,
    adviceText,
    reportId: report._id,
  };
}

module.exports = {
  runCitizenAlertAgent,
  runHospitalAdviceAgent,
};
