import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="theme-bg-primary p-2 rounded-xl">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Excellence Academy</h1>
                <p className="text-sm theme-text-primary">Where Dreams Take Flight</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students to achieve excellence in academics and beyond. Join thousands of successful students who trusted us with their future.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 theme-text-primary hover:scale-110 transition-transform cursor-pointer" />
              <Twitter className="h-5 w-5 theme-text-primary hover:scale-110 transition-transform cursor-pointer" />
              <Instagram className="h-5 w-5 theme-text-primary hover:scale-110 transition-transform cursor-pointer" />
              <Youtube className="h-5 w-5 theme-text-primary hover:scale-110 transition-transform cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Courses', 'Admissions'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-400 hover:theme-text-primary transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Programs</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400 hover:theme-text-primary transition-colors cursor-pointer">JEE Main & Advanced</li>
              <li className="text-gray-400 hover:theme-text-primary transition-colors cursor-pointer">NEET UG</li>
              <li className="text-gray-400 hover:theme-text-primary transition-colors cursor-pointer">Board Exams</li>
              <li className="text-gray-400 hover:theme-text-primary transition-colors cursor-pointer">Olympiads</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 theme-text-primary flex-shrink-0" />
                <span className="text-gray-400">123 Education Street, Learning City, 110001</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 theme-text-primary flex-shrink-0" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 theme-text-primary flex-shrink-0" />
                <span className="text-gray-400">info@excellenceacademy.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Excellence Academy. All rights reserved.
          </p>
          
          {/* Theme Switcher */}
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <span className="text-sm text-gray-400">Theme:</span>
            <div className="flex space-x-2">
              {Object.entries(themes).map(([key, themeData]) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    theme === key
                      ? 'ring-2 ring-white scale-110'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: themeData.color }}
                  title={themeData.name}
                >
                  <span className="text-xs">{themeData.emoji}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;