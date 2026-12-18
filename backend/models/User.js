import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    githubId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    username: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: null,
      lowercase: true,
      trim: true,
    },

    avatarUrl: {
      type: String,
      default: "",
    },

    // Encrypted GitHub token fields
    githubAccessTokenEncrypted: {
      type: String,
      select: false,
    },

    githubTokenIv: {
      type: String,
      select: false,
    },

    githubTokenAuthTag: {
      type: String,
      select: false,
    },

    githubTokenScopes: {
      type: [String],
      default: [],
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
