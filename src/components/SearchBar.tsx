import React, { useState } from 'react';
import { IconSearch } from './Icons.tsx';

/**
 * Props for the component.
 */
interface SearchBarProps {
    // Callback function to execute when a search is submitted.
    onSearch: (username: string) => void;
}

/**
 * Search input component for searching GitHub users.
 */
export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    // State to hold the value of the search input
    const [query, setQuery] = useState('');

    /**
     * Handle form submission event.
     */
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Only trigger search if the query is not empty.
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative mt-9 shadow-lg rounded-2xl">
            {/* Search Icon */}
            <div className="absolute top-1/2 left-4 md:left-8 transform -translate-y-1/2">
                <IconSearch />
            </div>
            {/* Search input field */}
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search GitHub username…"
                className="w-full h-[60px] md:h-[69px] pl-11 md:pl-20 pr-28 bg-card dark:bg-card rounded-2xl text-text-alt dark:text-text text-h3 focus:outline-none focus:ring-2 focus:ring-primary placeholder-text dark:placeholder-text"
            />
            {/* Search button */}
            <button type="submit" className="absolute top-1/2 right-2.5 transform -translate-y-1/2 bg-primary text-white font-bold text-h3 px-4 md:px-6 py-3 rounded-xl hover:opacity-80 transition-opacity">
                Search
            </button>
        </form>
    );
};
