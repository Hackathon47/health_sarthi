// backend/src/seed.js
require("dotenv").config();
const mongoose = require("mongoose");

const Citizen = require("./models/Citizen");
const Hospital = require("./models/Hospital");

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected for seeding");

    // --- SAMPLE CITIZENS FOR 10 CITIES ---
    const citizens = [
      {
        name: "Adi Delhi",
        email: "adi13.hype@gmail.com",
        phone: "+918850948630",
        city: "Delhi",
      },
      {
        name: "Mira Mumbai",
        email: "onlyai1303@gmail.com",
        phone: "+918850948630",
        city: "Mumbai",
      },
      {
        name: "Kunal Kolkata",
        email: "adic.012621@gmail.com",
        phone: "+918850948630",
        city: "Kolkata",
      },
      {
        name: "Chirag Chennai",
        email: "adi13.hype@gmail.com",
        phone: "+918850948630",
        city: "Chennai",
      },
      {
        name: "Bhavya Bengaluru",
        email: "onlyai1303@gmail.com",
        phone: "+918850948630",
        city: "Bengaluru",
      },
      {
        name: "Hema Hyderabad",
        email: "adic.012621@gmail.com",
        phone: "+918850948630",
        city: "Hyderabad",
      },
      {
        name: "Aarav Ahmedabad",
        email: "adi13.hype@gmail.com",
        phone: "+918850948630",
        city: "Ahmedabad",
      },
      {
        name: "Prisha Pune",
        email: "onlyai1303@gmail.com",
        phone: "+918850948630",
        city: "Pune",
      },
      {
        name: "Jai Jaipur",
        email: "adic.012621@gmail.com",
        phone: "+918850948630",
        city: "Jaipur",
      },
      {
        name: "Laksh Lucknow",
        email: "adi13.hype@gmail.com",
        phone: "+918850948630",
        city: "Lucknow",
      },
    ];

    // --- SAMPLE HOSPITALS FOR 10 CITIES ---
    const hospitals = [
      {
        name: "Delhi City Hospital",
        city: "Delhi",
        contactEmail: "onlyai1303@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Mumbai General Hospital",
        city: "Mumbai",
        contactEmail: "adic.012621@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Kolkata Care Hospital",
        city: "Kolkata",
        contactEmail: "adi13.hype@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Chennai Health Centre",
        city: "Chennai",
        contactEmail: "onlyai1303@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Bengaluru Medical Institute",
        city: "Bengaluru",
        contactEmail: "adic.012621@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Hyderabad Metro Hospital",
        city: "Hyderabad",
        contactEmail: "adi13.hype@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Ahmedabad City Hospital",
        city: "Ahmedabad",
        contactEmail: "onlyai1303@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Pune Central Hospital",
        city: "Pune",
        contactEmail: "adic.012621@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Jaipur Health Hub",
        city: "Jaipur",
        contactEmail: "adi13.hype@gmail.com",
        contactPhone: "+918850948630",
      },
      {
        name: "Lucknow Medical Centre",
        city: "Lucknow",
        contactEmail: "onlyai1303@gmail.com",
        contactPhone: "+918850948630",
      },
    ];

    // Clear existing (optional, for clean re-seed)
    await Citizen.deleteMany({});
    await Hospital.deleteMany({});

    const insertedCitizens = await Citizen.insertMany(citizens);
    const insertedHospitals = await Hospital.insertMany(hospitals);

    console.log(`Inserted ${insertedCitizens.length} citizens`);
    console.log(`Inserted ${insertedHospitals.length} hospitals`);

    await mongoose.disconnect();
    console.log("MongoDB disconnected. Seeding complete.");
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

main();
