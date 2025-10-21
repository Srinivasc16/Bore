import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#explanation", label: "Explanation" },
    { href: "#simulation", label: "Simulation" },
    { href: "#github", label: "GitHub" },
  ];

  return (
    <nav
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
        scrolled ? "top-2 scale-95" : "top-4 scale-100"
      }`}
      style={{ width: "calc(100% - 2rem)", maxWidth: "1200px" }}
    >
      <div
        className={`relative rounded-2xl transition-all duration-300 ${
          isDark
            ? "bg-white/10 border border-white/20"
            : "bg-white/40 border border-white/60"
        } backdrop-blur-xl shadow-2xl`}
        style={{
          boxShadow: isDark
            ? "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
            : "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
        }}
      >
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1
                className={`text-2xl font-bold transition-all duration-300 ${
                  isDark
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
                    : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
                }`}
              >
                BORE Scheduler
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
                    isDark
                      ? "text-gray-200 hover:text-white hover:bg-white/10"
                      : "text-gray-700 hover:text-gray-900 hover:bg-white/50"
                  }`}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {link.label}
                </a>
              ))}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`ml-2 p-2.5 rounded-xl transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/20 text-yellow-400"
                    : "bg-white/50 hover:bg-white/80 text-gray-700"
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/20 text-yellow-400"
                    : "bg-white/50 hover:bg-white/80 text-gray-700"
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isDark
                    ? "bg-white/10 hover:bg-white/20 text-gray-200"
                    : "bg-white/50 hover:bg-white/80 text-gray-700"
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-500 ${
              isOpen ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="space-y-2 pt-2 border-t border-white/20">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isDark
                      ? "text-gray-200 hover:text-white hover:bg-white/10"
                      : "text-gray-700 hover:text-gray-900 hover:bg-white/50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;