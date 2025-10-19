import { useState, useCallback } from 'react';
import { fetchGithubUser } from '../api/github';
import type { GithubUser } from '../types/github';

export const useGithubUser = () => {
    const [user, setUser] = useState<GithubUser | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    /**
     * Loads a user by their username, updating state for loading, error, and user data.
     */
    const loadUser = useCallback(async (username: string) => {
        setLoading(true);
        setError(null);
        try {
            const userData = await fetchGithubUser(username);
            setUser(userData);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred');
            }
            setUser(null); // Clear previous user data on error
        } finally {
            setLoading(false);
        }
    }, []);

    return { user, loading, error, loadUser };
};
