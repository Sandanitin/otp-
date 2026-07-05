import { useState, useEffect } from 'react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'transparency', label: 'Transparency' },
  { id: 'contact', label: 'Contact' },
  { id: 'apply', label: 'Apply Now' },
];

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/95 dark:bg-[#0a0f1e]/95 backdrop-blur-xl border-b border-slate-200 dark:border-[rgba(255,133,64,0.12)] shadow-[0_4px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_40px_rgba(0,0,0,0.4)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 group"
        >
          <img
            src="/logo.png"
            alt="OPT Guide Logo"
            className="h-12 w-auto object-contain rounded-lg shadow-[0_0_20px_rgba(255,133,64,0.15)]"
          />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.filter(n => n.id !== 'apply').map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-link-underline px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                activeTab === item.id
                  ? 'text-[#ff8540] active'
                  : 'text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-[#f0ede8]'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-lg text-slate-800 dark:text-slate-200 hover:text-[#ff8540] dark:hover:text-[#ff8540] hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setActiveTab('apply')}
            className={`ml-4 px-5 py-2 rounded-lg text-[13px] font-bold tracking-wide uppercase transition-all duration-300 ${
              activeTab === 'apply'
                ? 'bg-[#ff8540] text-white dark:text-slate-950'
                : 'bg-[rgba(255,133,64,0.08)] dark:bg-[rgba(255,133,64,0.12)] text-[#ff8540] border border-[rgba(255,133,64,0.2)] dark:border-[rgba(255,133,64,0.3)] hover:bg-[rgba(255,133,64,0.15)] dark:hover:bg-[rgba(255,133,64,0.2)]'
            }`}
          >
            Apply Now
          </button>
        </div>

        {/* Mobile menu toggle & Theme toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-800 dark:text-slate-200 hover:text-[#ff8540] dark:hover:text-[#ff8540] hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          
          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-[#ff8540] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#ff8540] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#ff8540] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-4 pt-2 bg-white dark:bg-[#0d1526] border-t border-slate-200 dark:border-[rgba(255,133,64,0.12)] flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setMenuOpen(false); }}
              className={`text-left px-4 py-3 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-[rgba(255,133,64,0.08)] dark:bg-[rgba(255,133,64,0.1)] text-[#ff8540]'
                  : 'text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-[#f0ede8]'
              } ${item.id === 'apply' ? 'mt-2 text-center bg-[rgba(255,133,64,0.08)] dark:bg-[rgba(255,133,64,0.12)] text-[#ff8540] border border-[rgba(255,133,64,0.2)] dark:border-[rgba(255,133,64,0.3)]' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
