const mongoose = require("mongoose");
const SupplierBuyerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["supplier", "buyer"],
    },
    contact: {
      type: Number,
      required: true,
      trim: true,
      unique:true,
      match:[/^\+?[1-9]\d{1,14}$/,"Enter a valid contact number"],
    },
    email: {
      type: String,
      required: true,
      unique:true,
      match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Enter a valid email address"],
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    categories: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("SupplierBuyer", SupplierBuyerSchema);
