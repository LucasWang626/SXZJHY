/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Building2, Menu, X, ShieldCheck, Cpu } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  showCrm: boolean;
  setShowCrm: (show: boolean) => void;
}

export default function Navbar({ activeSection, setActiveSection, showCrm, setShowCrm }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: '首页', eng: 'Home' },
    { id: 'services', label: '核心业务', eng: 'Services' },
    { id: 'calculator', label: '自助造价测算', eng: 'Estimator' },
    { id: 'ai-consult', label: 'AI造价顾问', eng: 'AI Advisor' },
    { id: 'cases', label: '经典案例', eng: 'Cases' },
    { id: 'contact', label: '业务意向登记', eng: 'Cooperation' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setShowCrm(false);
    setMobileMenuOpen(false);
  };

  const handleCrmClick = () => {
    setShowCrm(true);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => handleNavClick('home')}
            id="navbar-brand-logo"
          >
            <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg text-slate-950 shadow-md shadow-amber-500/20">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="font-extrabold text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-amber-400">
                  筑久恒业
                </span>
                <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-amber-500/20 border border-amber-500/40 text-amber-400 rounded">
                  项目管理 & 造价
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-widest uppercase">
                ZHUJIU HENGYE PROJECT MANAGEMENT
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id && !showCrm;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group flex flex-col items-center ${
                    isActive 
                      ? 'text-amber-400 bg-slate-800/60' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/30'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[9px] text-slate-400 tracking-wider font-mono uppercase group-hover:text-amber-500 transition-colors">
                    {item.eng}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-amber-500 rounded-full" />
                  )}
                </button>
              );
            })}

            <div className="h-6 w-px bg-slate-800 mx-3" />

            {/* CRM Admin button */}
            <button
              onClick={handleCrmClick}
              id="nav-crm-btn"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center space-x-1.5 ${
                showCrm 
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/10' 
                  : 'bg-slate-800/80 hover:bg-slate-800 text-amber-400 hover:text-amber-300 border border-amber-500/30'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>智能CRM后台</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle menu"
              id="nav-mobile-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900/95 px-4 pt-2 pb-6 space-y-2 shadow-2xl animate-fade-in">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id && !showCrm;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold flex justify-between items-center ${
                  isActive 
                    ? 'bg-slate-800 text-amber-400 border-l-4 border-amber-500' 
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-slate-500 uppercase">{item.eng}</span>
              </button>
            );
          })}
          <div className="border-t border-slate-800/60 my-2 pt-2" />
          <button
            onClick={handleCrmClick}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold flex items-center space-x-2 ${
              showCrm 
                ? 'bg-amber-500 text-slate-950 font-bold' 
                : 'bg-slate-800 text-amber-400 border border-amber-500/20'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>智能CRM后台 (管理端)</span>
          </button>
        </div>
      )}
    </nav>
  );
}
