import mongoose from "mongoose";

export const CATEGORIES = [
  "Women's Rights", "Government Schemes", "Helplines", "Support Organizations"
];

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 120 },
  category: { type: String, required: true, enum: CATEGORIES },
  description: { type: String, required: true, minlength: [20, "Description must be at least 20 characters"] },
  contactNumber: { type: String, trim: true, default: "" },
  websiteLink: {
    type: String, trim: true, default: "",
    validate: {
      validator: (value) => !value || /^https?:\/\/.+\..+/.test(value),
      message: "Website link must be a valid http or https URL"
    }
  },
  dateAdded: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Resource", resourceSchema);
