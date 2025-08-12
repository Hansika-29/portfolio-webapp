import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProfileCard from './components/ProfileCard';
import MainContent from './components/MainContent';

// The main App component ties all the smaller components together to form the complete page.
// It acts as the parent container and manages the overall layout.
function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased">
      <Header />
      <main className="pt-24 pb-8 px-4 lg:px-8">
        <HeroSection />
        <div className="max-w-8xl mx-auto flex flex-col md:flex-row gap-2">
          <ProfileCard />
          <MainContent />
        </div>
      </main>
    </div>
  );
}

export default App;
