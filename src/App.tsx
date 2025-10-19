import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ProfileCard } from './components/ProfileCard';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { useGithubUser } from './hooks/useGithubUser';

/**
 * Theme states for the application.
 */
type Theme = 'light' | 'dark';

/**
 * Main application component.
 * Manages the application's theme state and fetches GitHub user data.
 */
function App() {
    // Manage the current theme (light or dark)
    const [theme, setTheme] = useState<Theme>('light');
    // Hook to manage fetching GitHub user data and API state
    const { user, loading, error, loadUser } = useGithubUser();

    // Determine the theme based on user's local storage or their OS preference (prefers-color-scheme).
    useEffect(() => {
        // Check local storage and system preference for initial theme
        const isDarkMode = localStorage.theme === 'dark' ||
            (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setTheme(isDarkMode ? 'dark' : 'light');
    }, []);

    // Fetch the default user profile ('octocat').
    useEffect(() => {
        loadUser('octocat').then(() => null);
    }, [loadUser]);

    // Runs when the 'theme' state changes.
    useEffect(() => {
        // Apply theme changes to the document and local storage
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    {/* Page Header: Contains title and theme switcher */}
    return (
        <div className="bg-bg dark:bg-bg min-h-screen flex flex-col justify-between items-start md:items-center pt-8 md:pt-0 font-mono transition-colors duration-300">
            <div></div>
            <div className="w-full max-w-[730px] px-6 md:px-0">
                {/* Page title & Theme switcher */}
                <header className="flex justify-between items-center">
                    <h1 className="text-h1 font-bold leading-h1 text-text-alt dark:text-text">devfinder</h1>
                    <ThemeSwitcher theme={theme} setTheme={setTheme}/>
                </header>

                <main>
                    {/* Search bar component */}
                    <SearchBar onSearch={loadUser}/>
                    {/* Show Loading indicator */}
                    {loading && <p className="text-center mt-8 text-text dark:text-text">Loading...</p>}
                    {/* Show Error message */}
                    {error && (<p className="text-center mt-8 text-red-500 font-bold">{error}</p>)}
                    {/* Show user profile card */}
                    {user && !loading && <ProfileCard user={user}/>}
                </main>
            </div>

            <footer className="w-full max-w-[730px] pb-4">
                <a href="https://danielchristensen.dev" className="text-body text-primary dark:text-primary">Visit my website</a>
                <h1 className="text-h1 font-bold leading-h1 text-text-alt dark:text-text">
                    Daniel Christensen
                </h1>
            </footer>
        </div>
    );
}

export default App;
