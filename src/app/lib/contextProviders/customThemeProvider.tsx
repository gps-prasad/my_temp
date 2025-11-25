"use client"
import React, { createContext, useContext, useState } from 'react'
import { DefaultTheme } from '@mui/system';
import { ThemeProvider } from '@mui/material/styles';
import {darkTheme, lightTheme, indigoLightTheme } from '@/theme';

export type Themes = 'indigoLight' | 'light' | 'dark';

const ThemeContext = createContext({
    setTheme: (param:Themes) => {},
    activeTheme: 'indigoLight' as Themes,
  });


export default function CustomThemeProvider({ children }: { children: React.ReactNode }) {
    const [activeTheme, setActiveTheme] = useState<Themes>('indigoLight');
    const themeSelector = (mode:Themes) => {
        switch (mode) {
            case 'indigoLight':
                return indigoLightTheme
            case 'light':
                return lightTheme
            case 'dark':
                return darkTheme
            default:
                return indigoLightTheme
        } 
    }
    const setTheme = (selectedTheme:Themes) => {
        setActiveTheme(selectedTheme);
    };
    return (
        <ThemeContext.Provider value={{ setTheme, activeTheme }}>
        <ThemeProvider theme={themeSelector(activeTheme)}>
          {children}
        </ThemeProvider>
      </ThemeContext.Provider>
    )
}

export const useCustomThemeContext = () => useContext(ThemeContext);
