import crypto from "crypto";
import User from "../models/User.js";
import { encryptToken } from "../services/tokenService.js";

// Start GitHub OAuth
export const githubLogin = async (req, res) => {
  try {
    const state = crypto.randomBytes(32).toString("hex");

    req.session.oauthState = state;

    await new Promise((resolve, reject) => {
      req.session.save((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    const params = new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID,
      redirect_uri: process.env.GITHUB_CALLBACK_URL,
      scope: "read:user user:email repo",
      state,
    });

    res.redirect(`https://github.com/login/oauth/authorize?${params}`);
  } catch (error) {
    console.error("GitHub login error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to start GitHub authentication",
    });
  }
};

// GitHub OAuth callback
export const githubCallback = async (req, res) => {
  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.redirect(
        `${process.env.CLIENT_URL}/login?error=authorization_denied`,
      );
    }

    // Validate OAuth state
    // Validate OAuth state
    const savedState = req.session.oauthState;

    const isValidState =
      typeof state === "string" &&
      typeof savedState === "string" &&
      /^[a-f0-9]{64}$/i.test(state) &&
      /^[a-f0-9]{64}$/i.test(savedState) &&
      crypto.timingSafeEqual(
        Buffer.from(state, "hex"),
        Buffer.from(savedState, "hex"),
      );

    if (!isValidState) {
      return res.status(403).json({
        success: false,
        message: "Invalid OAuth state",
      });
    }

    delete req.session.oauthState;

    if (typeof code !== "string" || !code) {
      return res.status(400).json({
        success: false,
        message: "Authorization code is missing",
      });
    }

    // Exchange authorization code for access token
    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: process.env.GITHUB_CALLBACK_URL,
        }),
      },
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || tokenData.error || !tokenData.access_token) {
      throw new Error("GitHub token exchange failed");
    }

    const accessToken = tokenData.access_token;

    // Fetch GitHub profile
    const profileResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });

    if (!profileResponse.ok) {
      throw new Error("Unable to fetch GitHub profile");
    }

    const profile = await profileResponse.json();

    // Fetch verified email if the profile email is private
    let email = profile.email || null;

    if (!email) {
      const emailResponse = await fetch("https://api.github.com/user/emails", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
      });

      if (emailResponse.ok) {
        const emails = await emailResponse.json();

        email =
          emails.find((item) => item.primary && item.verified)?.email || null;
      }
    }

    // Encrypt GitHub access token
    const encrypted = encryptToken(accessToken);

    const scopes = tokenData.scope
      ? tokenData.scope.split(",").filter(Boolean)
      : [];

    // Create or update user
    const user = await User.findOneAndUpdate(
      { githubId: String(profile.id) },
      {
        $set: {
          username: profile.login,
          name: profile.name || "",
          email,
          avatarUrl: profile.avatar_url,
          githubAccessTokenEncrypted: encrypted.encryptedToken,
          githubTokenIv: encrypted.iv,
          githubTokenAuthTag: encrypted.authTag,
          githubTokenScopes: scopes,
          lastLoginAt: new Date(),
        },
      },
      {
        // new: true,
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    // Regenerate session to prevent session fixation
    await new Promise((resolve, reject) => {
      req.session.regenerate((sessionError) => {
        if (sessionError) reject(sessionError);
        else resolve();
      });
    });

    req.session.userId = user._id.toString();

    await new Promise((resolve, reject) => {
      req.session.save((sessionError) => {
        if (sessionError) reject(sessionError);
        else resolve();
      });
    });

    res.redirect(`${process.env.CLIENT_URL}/dashboard?login=success`);
  } catch (error) {
    console.error("GitHub callback error:", error.message);

    res.redirect(`${process.env.CLIENT_URL}/login?error=authentication_failed`);
  }
};

// Get currently authenticated user
export const getMe = async (req, res) => {
  try {
    const user = req.user;

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        githubId: user.githubId,
        username: user.username,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user information.",
    });
  }
};

// Logout authenticated user
export const logout = async (req, res) => {
  try {
    req.session.destroy((error) => {
      if (error) {
        console.error("Logout error:", error.message);

        return res.status(500).json({
          success: false,
          message: "Unable to logout.",
        });
      }

      res.clearCookie("repoguard.sid", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });

      return res.status(200).json({
        success: true,
        message: "Logged out successfully.",
      });
    });
  } catch (error) {
    console.error("Logout error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to logout.",
    });
  }
};
