import { fetchOwnedRepositories } from "../services/githubService.js";

export const getRepositories = async (req, res) => {
  try {
    const repositories = await fetchOwnedRepositories(req.user._id);

    return res.status(200).json({
      success: true,
      count: repositories.length,
      repositories,
    });
  } catch (error) {
    console.error("Repository fetch error:", error.message);

    if (error.message === "GITHUB_TOKEN_MISSING" || error.status === 401) {
      return res.status(401).json({
        success: false,
        message: "GitHub access expired. Please log in again.",
      });
    }

    if (error.status === 403) {
      return res.status(429).json({
        success: false,
        message: "GitHub rate limit reached. Please try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to fetch repositories.",
    });
  }
};
