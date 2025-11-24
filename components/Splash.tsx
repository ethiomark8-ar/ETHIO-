import React, { useEffect, useState } from 'react';
import { WifiOff, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashProps {
  onComplete: () => void;
}

const Splash: React.FC<SplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showNetworkError, setShowNetworkError] = useState(false);

  useEffect(() => {
    // Check network immediately on mount
    if (!navigator.onLine) {
      setShowNetworkError(true);
      return;
    }

    // Simulate loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    // Also listen for offline events during splash
    const handleOffline = () => {
      setShowNetworkError(true);
      clearInterval(interval);
    };

    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (progress === 100 && !showNetworkError) {
      setTimeout(onComplete, 500);
    }
  }, [progress, showNetworkError, onComplete]);

  const handleRetry = () => {
    window.location.reload();
  };

  const handleClose = () => {
    setShowNetworkError(false);
    // Resume loading or finish immediately to let user in (Offline mode)
    setProgress(100);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-ethio-green/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-ethio-red/20 rounded-full blur-3xl animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-ethio-green via-ethio-yellow to-ethio-red drop-shadow-lg">
          ETHIOMARK8
        </h1>
        <p className="mt-2 text-gray-400 text-sm tracking-widest uppercase">Premium Marketplace</p>
      </motion.div>

      {/* Loading Bar moved to bottom */}
      <div className="absolute bottom-12 left-0 right-0 z-10 flex flex-col items-center px-6">
        <div className="w-64">
            <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
            <motion.div 
                className="h-full bg-gradient-to-r from-ethio-green to-ethio-yellow"
                style={{ width: `${progress}%` }}
            />
            </div>
            {/* Phone number removed */}
        </div>
      </div>

      <AnimatePresence>
        {showNetworkError && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-6"
          >
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-xs text-center shadow-2xl">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <WifiOff className="text-red-500 w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Connection Failed</h3>
              <p className="text-gray-400 text-xs mb-6">
                Please check your internet connection and try again.
              </p>
              <div className="space-y-3 text-sm text-gray-300 bg-black/40 p-4 rounded-xl mb-6 border border-gray-800">
                <p className="flex items-center justify-center gap-2">☎️ 0942303002</p>
                <p className="flex items-center justify-center gap-2">📧 Ethiopianmark8@gmail.com</p>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={handleRetry}
                  className="flex-1 bg-ethio-green hover:bg-green-600 text-white py-2.5 rounded-xl font-medium text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-green-900/20"
                >
                  <RefreshCw size={16} /> Retry
                </button>
                <button 
                  onClick={handleClose}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 py-2.5 rounded-xl font-medium text-sm transition"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Splash;