import { useSettings } from '../SettingsContext';

const SettingsPanel = () => {
  const { theme, setTheme, language, setLanguage, resetSettings } = useSettings();

  return (
    <div className="panel">
      <h3>Settings</h3>
      <div>
        <label>Theme: </label>
        <button onClick={() => setTheme('light')} disabled={theme === 'light'}>Light</button>
        <button onClick={() => setTheme('dark')} disabled={theme === 'dark'}>Dark</button>
      </div>
      <br />
      <div>
        <label>Language: </label>
        <button onClick={() => setLanguage('en')} disabled={language === 'en'}>EN</button>
        <button onClick={() => setLanguage('th')} disabled={language === 'th'}>TH</button>
      </div>
      <br />
      <button onClick={resetSettings} className="reset-btn">Reset to Default</button>
    </div>
  );
};

export default SettingsPanel;