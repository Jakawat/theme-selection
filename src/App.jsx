import { SettingsProvider } from './SettingsContext';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import PreviewCard from './components/PreviewCard';
import './App.css';

function App() {
  return (
    <SettingsProvider>
      <div className="content">
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </SettingsProvider>
  );
}

export default App;