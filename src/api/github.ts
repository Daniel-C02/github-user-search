import type { GithubError, GithubUser } from '../types/github';

/*
 * Mock Data
 */
// A user object that matches the GithubUser type.
const mockUser: GithubUser = {
    login: "octocat",
    id: 583231,
    avatar_url: "https://avatars.githubusercontent.com/u/583231?v=4",
    html_url: "https://github.com/octocat",
    name: "The Octocat",
    company: "@github",
    blog: "https://github.blog",
    location: "San Francisco",
    bio: "This is a mock bio for the legendary Octocat. It has just enough text to see how the layout handles a short paragraph of biographical information.",
    twitter_username: null, // To test the "Not Available" state
    public_repos: 8,
    followers: 3938,
    following: 9,
    created_at: "2011-01-25T18:44:36Z",
};

// An error object to simulate a "Not Found" response.
const mockError: GithubError = {
    message: "Not Found",
    documentation_url: "https://docs.github.com/rest/users/users#get-a-user"
}

/**
 * Fetches a user from the GitHub API or returns a mock user for development.
 * @param username - The GitHub username to search for.
 * @returns A promise that resolves to the GithubUser object.
 * @throws An error if the user is not found.
 */
export const fetchGithubUser = async (username: string): Promise<GithubUser> => {
    /*
     * Development Mock Logic
     */
    /*
    // This simulates the API call to avoid hitting rate limits.
    // To test the error state, search for the username "notfound".
    console.log(`DEV MODE: Mocking fetch for user "${username}"`);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username.toLowerCase() === 'notfound') {
                // Simulate a user not found error
                console.log("DEV MODE: Simulating user not found.");
                reject(new Error(mockError.message));
            } else {
                // Return the mock user for any other username
                console.log("DEV MODE: Returning mock Octocat user.");
                resolve(mockUser);
            }
        }, 500); // Simulate a 500ms network delay
    });
    */

    /*
     * Real API Call
     */
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
        const errorData: GithubError = await response.json();
        throw new Error(errorData.message || 'User not found');
    }

    return await response.json();
};
