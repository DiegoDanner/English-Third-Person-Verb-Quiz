import React from 'react';

const Logo: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary mr-2">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 7C13.6569 7 15 8.34315 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 10H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 7V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ThemeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
);

const Header: React.FC = () => {
  return (
    <header className="w-full bg-light-bg shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Left Side */}
        <div className="flex items-center">
          <Logo />
          <span className="text-xl font-bold text-dark-text">Danner Idiomas</span>
        </div>
        
        {/* Right Side */}
        <div className="flex items-center space-x-4">
          <a href="#" className="text-light-text hover:text-dark-text transition-colors">Menu</a>
          <button className="flex items-center bg-slate-700 text-dark-text px-3 py-2 rounded-md hover:bg-slate-600 transition-colors">
            <ThemeIcon />
            Theme
          </button>
          <span className="text-light-text text-sm hidden md:block">Logado como: Diego Danner</span>
          <button className="bg-accent text-white font-bold px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
            Sair
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;