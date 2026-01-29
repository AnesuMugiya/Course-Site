import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import RemindersSidebar from './components/RemindersSidebar';

// Import your actual page components
import Home from './pages/Home';
import Lectures from './pages/Lectures';
import Notes from './pages/Notes';
import Practicals from './pages/Practicals';
import Projects from './pages/Projects';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isDark, setIsDark] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'lectures':
        return <Lectures />;
      case 'notes':
        return <Notes />;
      case 'practicals':
        return <Practicals />;
      case 'projects':
        return <Projects />;
      default:
        return <Home />;
    }
  };

  // Toggle dark mode
  const handleToggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark', !isDark);
  };

  return (
    <div
      className={
        isDark
          ? 'relative min-h-screen w-screen overflow-x-hidden bg-gray-900'
          : 'relative min-h-screen w-screen overflow-x-hidden bg-gray-50'
      }
    >
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Right Reminders Sidebar */}
      <RemindersSidebar />

      {/* Main content area - offset for both sidebars on desktop */}
      <div className="lg:ml-80 lg:mr-80">
        <Navbar
          activeTab={activeTab}
          onToggleTheme={handleToggleTheme}
          isDark={isDark}
        />

        <main className="p-6 pt-6">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
};

export default App;
