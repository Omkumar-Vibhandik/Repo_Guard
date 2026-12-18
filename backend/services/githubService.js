import { Octokit } from "@octokit/rest";
import User from "../models/User.js";
import { decryptToken } from "./tokenService.js";

// Build an Octokit client using the logged-in user's own token
const getOctokitForUser = async (userId) => {
  const user = await User.findById(userId).select(
    "+githubAccessTokenEncrypted +githubTokenIv +githubTokenAuthTag",
  );

  if (!user || !user.githubAccessTokenEncrypted) {
    throw new Error("GITHUB_TOKEN_MISSING");
  }

  const token = decryptToken({
    encryptedToken: user.githubAccessTokenEncrypted,
    iv: user.githubTokenIv,
    authTag: user.githubTokenAuthTag,
  });

  return new Octokit({ auth: token });
};

// Fetch repositories owned by the user and return only safe fields
export const fetchOwnedRepositories = async (userId) => {
  const octokit = await getOctokitForUser(userId);

  const repos = await octokit.paginate(
    octokit.rest.repos.listForAuthenticatedUser,
    {
      affiliation: "owner",
      sort: "updated",
      per_page: 100,
    },
  );

  return repos.map((repo) => ({
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    isPrivate: repo.private,
    isFork: repo.fork,
    isArchived: repo.archived,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    openIssues: repo.open_issues_count, // GitHub counts open PRs here too
    defaultBranch: repo.default_branch,
    pushedAt: repo.pushed_at,
    updatedAt: repo.updated_at,
    url: repo.html_url,
  }));
};
