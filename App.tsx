import React, { useState, useCallback } from 'react';
import { AppView, Language, Industry } from './types';
import Sidebar from './components/Sidebar';
import Step1DomainDefinition from './components/Step1_DomainDefinition';
import Step2DataGeneration from './components/Step2_DataGeneration';
import Step3OntologyModeling from './components/Step3_OntologyModeling';
import Step4AgentSimulation from './components/Step4_AgentSimulation';
import Step0IndustrySelection from './components/Step0_IndustrySelection';
import { VdsIcon, ArrowLeftIcon } from './components/icons';
import { content } from './content';

const LanguageSwitcher: React.FC<{ language: Language, setLanguage: (lang: Language) => void }> = ({ language, setLanguage }) => {
  return (
    <div className="flex items-center space-x-2 ml-auto">
      <button
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${language === 'en' ? 'bg-cyan-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
      >
        English
      </button>
      <button
        onClick={() => setLanguage('ko')}
        aria-pressed={language === 'ko'}
        className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${language === 'ko' ? 'bg-cyan-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
      >
        한국어
      </button>
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DOMAIN_DEFINITION);
  const [language, setLanguage] = useState<Language>('ko');
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | null>(null);

  const handleIndustrySelect = (industry: Industry) => {
    setSelectedIndustry(industry);
    setCurrentView(AppView.DOMAIN_DEFINITION);
  };
  
  const handleBackToSelection = () => {
    setSelectedIndustry(null);
  };

  const renderContent = useCallback(() => {
    if (!selectedIndustry) return null;
    
    const props = { language, content: content[selectedIndustry], industry: selectedIndustry };
    switch (currentView) {
      case AppView.DOMAIN_DEFINITION:
        return <Step1DomainDefinition {...props} />;
      case AppView.DATA_GENERATION:
        return <Step2DataGeneration {...props} />;
      case AppView.ONTOLOGY_MODELING:
        return <Step3OntologyModeling {...props} />;
      case AppView.AGENT_SIMULATION:
        return <Step4AgentSimulation {...props} />;
      default:
        return <Step1DomainDefinition {...props} />;
    }
  }, [currentView, language, selectedIndustry]);

  if (!selectedIndustry) {
    return <Step0IndustrySelection onSelect={handleIndustrySelect} language={language} setLanguage={setLanguage} />;
  }

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200 font-sans">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        language={language}
        content={content[selectedIndustry]}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-gray-800 shadow-md p-4 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center">
            <button onClick={handleBackToSelection} className="mr-4 p-2 rounded-full hover:bg-gray-700 transition-colors" aria-label="Back to industry selection">
              <ArrowLeftIcon className="w-5 h-5 text-gray-300" />
            </button>
            <VdsIcon className="w-8 h-8 mr-3 text-cyan-400" />
            <h1 className="text-xl font-bold text-white tracking-wider">
              {content[selectedIndustry].app.header[language]}
            </h1>
          </div>
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
