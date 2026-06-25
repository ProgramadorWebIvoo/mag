import React, {
    createContext,
    useState,
    useContext,
    useEffect,
    useCallback
} from 'react';

const initialState = {
    isDark: false
};

const ThemeContext = createContext(initialState);

export const useTheme = () => {
    const theme = useContext(ThemeContext);
    return theme;
};

function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(localStorage.getItem('DarkTheme') === 'true');
    }, []);

    const toggle = useCallback(
        e => {
            e && e.preventDefault();
            localStorage.setItem('DarkTheme', !isDark);
            setIsDark(value => !value);
        },
        [isDark]
    );
    
    return (
        <ThemeContext.Provider value={{ isDark, toggle }}>
            {children}
        </ThemeContext.Provider>
    );
}

export { ThemeProvider };
