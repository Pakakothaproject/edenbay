import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectPage from './pages/ProjectPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';
import TestimonialsPage from './pages/TestimonialsPage';
import CareersPage from './pages/CareersPage';
import { NAV_LINKS } from './constants';
import type { NavLink as NavLinkType } from './types';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from './components/Icons';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="text-3xl font-bold text-sky-600">
            Edenbay
          </NavLink>
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link: NavLinkType) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-sky-600' : isScrolled ? 'text-slate-800 hover:text-sky-600' : 'text-white hover:text-amber-400'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden lg:block">
             <a href="#/contact" className="px-5 py-3 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-colors duration-300 text-sm">Contact Us</a>
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`z-50 ${isScrolled ? 'text-slate-800' : 'text-white'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
       <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 bg-white z-40"
            >
                <div className="flex flex-col items-center justify-center h-full pt-20">
                    {NAV_LINKS.map((link: NavLinkType) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `py-4 text-2xl font-semibold transition-colors duration-300 ${isActive ? 'text-sky-600' : 'text-slate-800 hover:text-sky-600'}`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <a href="#/contact" className="mt-6 px-6 py-3 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-colors duration-300">Contact Us</a>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Edenbay</h3>
            <p className="text-sm leading-relaxed">Shaping skylines and building dreams, Edenbay is your trusted partner in creating spaces that inspire, innovate, and endure.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map(link => (
                <li key={link.path}>
                  <NavLink to={link.path} className="text-sm hover:text-sky-400 transition-colors duration-300">{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPinIcon className="w-5 h-5 mr-3 mt-1 text-sky-400 flex-shrink-0" />
                <span>House 100, Road 02, Block B, Niketan, Gulshan 1, Dhaka 1212, Bangladesh.</span>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-3 text-sky-400" />
                <span>+8801932-841804</span>
              </li>
              <li className="flex items-center">
                <MailIcon className="w-5 h-5 mr-3 text-sky-400" />
                <span>info@edenbaybd.com</span>
              </li>
              <li className="flex items-center">
                <ClockIcon className="w-5 h-5 mr-3 text-sky-400" />
                <span>Mon - Sat: 9:00 - 18:00</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe to our newsletter to get the latest updates.</p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="w-full px-3 py-2 text-slate-800 rounded-l-md focus:outline-none" />
              <button className="bg-sky-600 text-white px-4 rounded-r-md hover:bg-sky-700 transition-colors duration-300">Go</button>
            </form>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-700 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Edenbay. All Rights Reserved. Designed with excellence.</p>
        </div>
      </div>
    </footer>
  );
};


const ScrollToTop: React.FC = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}


const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex-grow bg-slate-50"
                >
                    {children}
                </motion.main>
            </AnimatePresence>
            <Footer />
        </div>
    );
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/project" element={<ProjectPage />} />
          <Route path="/project/:projectId" element={<ProjectDetailPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </AppLayout>
    </HashRouter>
  );
};

export default App;