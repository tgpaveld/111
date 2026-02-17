import React, { createContext, useContext, useState, useEffect } from 'react';

interface SettingsContextType {
    fontSize: number;
    setFontSize: (size: number) => void;
    fontFamily: string;
    setFontFamily: (font: string) => void;
    resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const FONTS = [
    { label: 'Inter (Системный)', value: 'Inter, sans-serif' },
    { label: 'Roboto Mono (Код)', value: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' },
    { label: 'Outfit (Премиум)', value: 'Outfit, sans-serif' },
    { label: 'Serif (Классика)', value: 'serif' }
];

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [fontSize, setFontSize] = useState(() => Number(localStorage.getItem('callai-fontSize')) || 12);
    const [fontFamily, setFontFamily] = useState(() => localStorage.getItem('callai-fontFamily') || 'Inter, sans-serif');

    useEffect(() => {
        localStorage.setItem('callai-fontSize', fontSize.toString());
        localStorage.setItem('callai-fontFamily', fontFamily);

        // Apply to document root for global CSS inheritance
        document.documentElement.style.fontSize = `${fontSize}px`;
        document.documentElement.style.fontFamily = fontFamily;
    }, [fontSize, fontFamily]);

    const resetSettings = () => {
        setFontSize(12);
        setFontFamily('Inter, sans-serif');
    };

    return (
        <SettingsContext.Provider value={{ fontSize, setFontSize, fontFamily, setFontFamily, resetSettings }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
