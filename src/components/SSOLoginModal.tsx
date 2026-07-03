import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, Key, Mail, Lock, Building, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/Button';
import { AnimatedLogo } from './ui/AnimatedLogo';
import { Input } from './ui/Input';
import { useAppContext } from '../App';

interface SSOLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SSOLoginModal({ isOpen, onClose }: SSOLoginModalProps) {
  const { t, language } = useLanguage();
  const { showToast } = useAppContext();
  const [step, setStep] = useState<'method' | 'credentials' | 'loading' | 'success'>('method');
  const [email, setEmail] = useState('');

  const handleSimulatedLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');
    
    // Simulate API call to SSO Provider (e.g. Keycloak)
    setTimeout(() => {
      setStep('success');
      showToast({ message: 'Successfully authenticated via Enterprise SSO.', type: 'success' });
      setTimeout(() => {
        onClose();
        // Reset state after close animation
        setTimeout(() => setStep('method'), 500);
      }, 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-slate-900/60 dark:bg-zinc-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] pointer-events-none flex items-center justify-center p-4 sm:p-6">
            <motion.div
              dir={language === 'ar' || language === 'fa' || language === 'ku' ? 'rtl' : 'ltr'}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="pointer-events-auto w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-zinc-800"
            >
              {/* Header */}
              <div className="relative h-32 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 dark:opacity-10 mix-blend-overlay"></div>
                <button 
                  onClick={onClose}
                  className="absolute top-4 end-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-white/50 dark:bg-zinc-800/50 hover:bg-white dark:hover:bg-zinc-800 rounded-full transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-20 h-20 -mt-4 relative z-10">
                  <AnimatedLogo />
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 relative min-h-[350px] flex flex-col justify-center">
                
                <AnimatePresence mode="wait">
                  {/* Step 1: Select Method */}
                  {step === 'method' && (
                    <motion.div
                      key="method"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-6"
                    >
                      <div className="text-center space-y-2">
                        <h2 className="text-2xl font-semibold text-[#002855] dark:text-white tracking-tight">
                          {t('auth.signin')}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Secure access to the KKM Digital Ecosystem via Central Identity.
                        </p>
                      </div>

                      <div className="space-y-3 pt-4">
                        <button 
                          onClick={() => setStep('credentials')}
                          className="w-full flex items-center justify-between p-4 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:border-kkm-blue-light hover:ring-1 hover:ring-kkm-blue-light transition-all rounded-xl text-start group shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-zinc-900 flex items-center justify-center text-slate-600 dark:text-slate-300">
                              <Building className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-slate-100 text-sm">Enterprise SSO</p>
                              <p className="text-xs text-slate-500">KKM Staff & Verified Partners</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-kkm-blue-light transition-colors rtl:rotate-180" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-700/50 transition-all rounded-xl text-start group">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-zinc-900 flex items-center justify-center text-slate-600 dark:text-slate-300">
                              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                              </svg>
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 dark:text-slate-100 text-sm">Google Workspace</p>
                              <p className="text-xs text-slate-500">External Contractors</p>
                            </div>
                          </div>
                        </button>
                      </div>

                      <div className="flex items-center justify-center gap-2 pt-4 text-xs text-slate-400">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span>Secured by Keycloak Identity Server</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Credentials Form */}
                  {step === 'credentials' && (
                    <motion.div
                      key="credentials"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <button 
                          onClick={() => setStep('method')}
                          className="p-2 -ms-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                        >
                          <ArrowRight className="w-5 h-5 rotate-180 rtl:rotate-0" />
                        </button>
                        <h2 className="text-xl font-semibold text-[#002855] dark:text-white">Enterprise SSO</h2>
                      </div>

                      <form onSubmit={handleSimulatedLogin} className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Organization Email</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none text-slate-400">
                              <Mail className="w-4 h-4" />
                            </div>
                            <Input 
                              type="email" 
                              required 
                              autoComplete="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="ps-10" 
                              placeholder="j.doe@kkm-intl.com" 
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                            <a href="#" className="text-xs text-kkm-blue-light hover:underline">Forgot?</a>
                          </div>
                          <div className="relative">
                            <div className="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none text-slate-400">
                              <Lock className="w-4 h-4" />
                            </div>
                            <Input 
                              type="password" 
                              required 
                              autoComplete="current-password"
                              className="ps-10" 
                              placeholder="••••••••" 
                            />
                          </div>
                        </div>

                        <Button type="submit" variant="primary" className="w-full mt-6">
                          {t('auth.signin')}
                        </Button>
                      </form>
                    </motion.div>
                  )}

                  {/* Step 3: Loading / Authenticating */}
                  {step === 'loading' && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center space-y-6 py-8"
                    >
                      <div className="w-16 h-16 relative flex items-center justify-center">
                        <div className="absolute inset-0 border-4 border-slate-100 dark:border-zinc-800 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-kkm-blue-light border-t-transparent rounded-full animate-spin"></div>
                        <Key className="w-6 h-6 text-kkm-blue-dark dark:text-kkm-blue-light animate-pulse" />
                      </div>
                      <div className="text-center space-y-1">
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">Authenticating</h3>
                        <p className="text-sm text-slate-500">Verifying credentials via SSO Provider...</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Success Phase */}
                  {step === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center space-y-6 py-8"
                    >
                      <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                          <ShieldCheck className="w-8 h-8" />
                        </motion.div>
                      </div>
                      <div className="text-center space-y-1">
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">Access Granted</h3>
                        <p className="text-sm text-slate-500">Redirecting to KKM Portal...</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>
          </div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
