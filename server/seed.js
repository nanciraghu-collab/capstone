import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";
import Resource from "./models/Resource.js";

dotenv.config();

const samples = [
  { title: "Protection of Women from Domestic Violence Act", category: "Women's Rights",
    description: "Learn about legal protection and support available under India's Protection of Women from Domestic Violence Act, 2005. Consult a qualified legal professional for advice.",
    websiteLink: "https://www.indiacode.nic.in/" },
  { title: "Free Legal Services", category: "Women's Rights",
    description: "Eligible women can seek free legal aid through the National Legal Services Authority and their State or District Legal Services Authorities.",
    websiteLink: "https://nalsa.gov.in/" },
  { title: "Pradhan Mantri Matru Vandana Yojana", category: "Government Schemes",
    description: "A Government of India maternity benefit scheme. Check the official portal for current eligibility, benefit details, application steps and updates.",
    websiteLink: "https://wcd.gov.in/" },
  { title: "Sukanya Samriddhi Account", category: "Government Schemes",
    description: "A small savings scheme intended for the benefit of a girl child. Confirm current rules, deposit limits and account-opening requirements with India Post or an authorized bank.",
    websiteLink: "https://www.indiapost.gov.in/" },
  { title: "Women Helpline — 181", category: "Helplines",
    description: "The Women Helpline number 181 is listed by government services in many parts of India. Availability and routing can vary by state; verify local operation before relying on it.",
    contactNumber: "181", websiteLink: "https://wcd.gov.in/" },
  { title: "Emergency Response Support — 112", category: "Helplines",
    description: "112 is India's pan-India emergency response number for urgent assistance. Use it when immediate emergency help is needed.",
    contactNumber: "112", websiteLink: "https://112.gov.in/" },
  { title: "National Commission for Women", category: "Support Organizations",
    description: "The National Commission for Women provides information about its mandate, complaint registration process and support resources through its official website.",
    websiteLink: "https://ncw.nic.in/" },
  { title: "National Legal Services Authority", category: "Support Organizations",
    description: "NALSA coordinates legal services for eligible people and provides information about free legal aid and access to legal services institutions.",
    websiteLink: "https://nalsa.gov.in/" }
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const existing = await Admin.findOne({ email });
  if (!existing) {
    const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
    const hashed = await bcrypt.hash(password, 12);
    await Admin.create({ name: process.env.ADMIN_NAME || "Portal Administrator", email, password: hashed, role: "admin" });
    console.log(`Admin created: ${email}`);
  } else console.log("Admin already exists; not changing credentials.");
  if (await Resource.countDocuments() === 0) {
    await Resource.insertMany(samples);
    console.log("Inserted 8 sample resources.");
  } else console.log("Resources already exist; sample data not inserted.");
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
