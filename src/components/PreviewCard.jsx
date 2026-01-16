import { useSettings } from '../SettingsContext';

const PreviewCard = () => {
  const { theme, language } = useSettings();

  const content = {
    en: "This is your preference preview.",
    th: "นี่คือหน้าตัวอย่างการตั้งค่า"
  };

  return (
    <div className="card">
      <p>Current Theme: <strong>{theme}</strong></p>
      <p>Current Language: <strong>{language}</strong></p>
      <p>{content[language]}</p>
    </div>
  );
};

export default PreviewCard;