import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeContext } from "../context/ThemeContext";
import { lightTheme, darkTheme } from '../04-styled-components/css/themes';
import { GlobalStyles } from '../04-styled-components/css/GlobalStyles';
import Navbar from "../04-styled-components/components/Navbar";

export default function RotaStyledComponents() {
    const { theme } = useContext(ThemeContext);
    const currentTheme = theme === 'light' ? lightTheme : darkTheme;

    return (
        <StyledThemeProvider theme={currentTheme}>
            <GlobalStyles />
            <Navbar />
            <main>
                <Outlet />
            </main>
        </StyledThemeProvider>
    );
}