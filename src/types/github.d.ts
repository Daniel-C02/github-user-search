
/**
 * Data structure for a GitHub user profile.
 */
export interface GithubUser {
    login: string;
    id: number;
    avatar_url: string;
    html_url: string;
    name: string | null;
    company: string | null;
    blog: string | null;
    location: string | null;
    twitter_username: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
}

/**
 * Error response object from the GitHub API.
 */
export interface GithubError {
    message: string;
    documentation_url: string;
}
