const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const UserSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },
    last_name: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Enter a valid email address",
      ],
      unique: [
        true,
        "Email already exists please contact the admin for support",
      ],
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    role: {
      type: String,
      enum: ["staff", "manager", "admin"],
      default: "staff",
    },
    permissions: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

//hashing the password before saving
UserSchema.pre("save",async function (next) {
    const salt=await bcrypt.genSalt();
    this.password=await bcrypt.hash(this.password,salt);
    next()
})

module.exports=mongoose.model('User',UserSchema);