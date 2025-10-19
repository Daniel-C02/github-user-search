import React from 'react';
import { IconSun, IconMoon } from './Icons.tsx';

type Theme = 'light' | 'dark';

/**
 * Props for the component.
 */
interface ThemeSwitcherProps {
    // active theme
    theme: Theme;
    // update the theme state in the parent
    setTheme: (theme: Theme) => void;
}

/**
 * Renders the theme toggle button.
 */
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ theme, setTheme }) => {
    return (
        <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="flex items-center gap-4 text-text dark:text-text uppercase text-h4 font-bold tracking-[2.5px] hover:opacity-70 transition-opacity"
        >
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
            {theme === 'light' ? <IconMoon /> : <IconSun />}
        </button>
    );
};