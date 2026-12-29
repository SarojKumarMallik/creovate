import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      trim: true,
      default: "",
      maxlength: [100, "Role cannot exceed 100 characters"],
    },
    company: {
      type: String,
      trim: true,
      default: "",
      maxlength: [120, "Company name cannot exceed 120 characters"],
    },
    message: {
      type: String,
      required: [true, "Testimonial message is required"],
      trim: true,
      maxlength: [1000, "Message cannot exceed 1000 characters"],
    },
    rating: {
      type: Number,
      min: [1, "Rating must be between 1 and 5"],
      max: [5, "Rating must be between 1 and 5"],
      default: 5,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

testimonialSchema.index({ status: 1, createdAt: -1 });

const Testimonial = mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
