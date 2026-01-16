/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('app-settings');
    return saved ? JSON.parse(saved).theme : 'light';
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('app-settings');
    return saved ? JSON.parse(saved).language : 'en';
  });

  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify({ theme, language }));
  }, [theme, language]);

  const setThemeAction = (t) => setTheme(t);
  const setLanguageAction = (l) => setLanguage(l);
  const resetSettings = () => {
    setTheme('light');
    setLanguage('en');
  };

  return (
    <SettingsContext.Provider value={{ theme, setTheme: setThemeAction, language, setLanguage: setLanguageAction, resetSettings }}>
      <div className={`app-container ${theme}`}>
        {children}
      </div>
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);