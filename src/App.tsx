import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ContentSection } from './components/ContentSection';
import { AIAssistant } from './components/AIAssistant';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currentSection, setCurrentSection] = useState('home');

  // Theme management
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleSectionChange = (section: string) => {
    setCurrentSection(section);
  };

  const renderMainContent = () => {
    if (currentSection === 'home') {
      return <HeroSection onSectionChange={handleSectionChange} />;
    } else if (currentSection === 'ai-zone') {
      return <AIAssistant />;
    } else {
      return <ContentSection section={currentSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        theme={theme}
        onThemeToggle={handleThemeToggle}
        onSectionChange={handleSectionChange}
        currentSection={currentSection}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderMainContent()}
      </main>
      
      {/* Footer */}
      <footer className="border-t bg-background mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold">EduAI Platform</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered education for all levels of learning. From preschool to advanced programming.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Learning Paths</h4>
              <div className="space-y-2 text-sm">
                <button 
                  onClick={() => handleSectionChange('preschool')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Preschool
                </button>
                <button 
                  onClick={() => handleSectionChange('programming')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Programming
                </button>
                <button 
                  onClick={() => handleSectionChange('computer-science')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Computer Science
                </button>
                <button 
                  onClick={() => handleSectionChange('ai-ml')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  AI & ML
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Resources</h4>
              <div className="space-y-2 text-sm">
                <button 
                  onClick={() => handleSectionChange('articles')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Articles
                </button>
                <button 
                  onClick={() => handleSectionChange('case-studies')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Case Studies
                </button>
                <button 
                  onClick={() => handleSectionChange('updates')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  News & Updates
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">AI Features</h4>
              <div className="space-y-2 text-sm">
                <button 
                  onClick={() => handleSectionChange('ai-zone')} 
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Ask AI
                </button>
                <span className="block text-muted-foreground">Code Helper</span>
                <span className="block text-muted-foreground">Quiz Generator</span>
                <span className="block text-muted-foreground">Smart Explanations</span>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 EduAI Platform. Empowering learning with artificial intelligence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}