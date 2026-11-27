
import React, {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    useCallback
} from 'react';

const ThemeContext = createContext(undefined);

const STORAGE_KEY = 'daffa-theme-preference';

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (['light', 'dark', 'system'].includes(saved)) {
            return saved;
        }
    } catch {
        // Ignore unavailable localStorage
    }

    return 'system';
};

const getSystemTheme = () => {
    if (typeof window === 'undefined') return 'light';

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
};

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(getInitialTheme);

    const [resolvedTheme, setResolvedTheme] = useState(() => {
        const initialTheme = getInitialTheme();

        return initialTheme === 'system'
            ? getSystemTheme()
            : initialTheme;
    });

    const setTheme = useCallback((newTheme) => {
        if (!['light', 'dark', 'system'].includes(newTheme)) return;

        setThemeState(newTheme);

        try {
            localStorage.setItem(STORAGE_KEY, newTheme);
        } catch {
            // Theme still works without persistence
        }
    }, []);

    // Resolve theme and listen to system changes
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        const updateTheme = () => {
            const actualTheme = theme === 'system'
                ? (mediaQuery.matches ? 'dark' : 'light')
                : theme;

            setResolvedTheme(actualTheme);
        };

        updateTheme();

        if (theme === 'system') {
            mediaQuery.addEventListener('change', updateTheme);

            return () => {
                mediaQuery.removeEventListener('change', updateTheme);
            };
        }
    }, [theme]);

    // Apply resolved theme to document
    useEffect(() => {
        const root = document.documentElement;

        root.dataset.theme = resolvedTheme;

        if (resolvedTheme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        root.classList.remove(
            'data-theme-light',
            'data-theme-dark',
            'data-theme-system'
        );

        root.classList.add(`data-theme-${resolvedTheme}`);
    }, [resolvedTheme]);

    const contextValue = useMemo(() => ({
        theme,
        setTheme,
        resolvedTheme
    }), [theme, setTheme, resolvedTheme]);

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            'useTheme must be used inside ThemeProvider'
        );
    }

    return context;
};
