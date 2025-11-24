import React, { useState } from 'react';
import { ArrowLeft, Upload, Sparkles, CheckCircle2, Store } from 'lucide-react';
import { generateListingDescription, suggestPrice } from '../services/geminiService';
import { CategoryType } from '../types';

interface PostWizardProps {
  onClose: () => void;
}

const PostWizard: React.FC<PostWizardProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [loadingAI, setLoadingAI] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    features: '',
    image: null as File | null
  });

  const handleGenerateDescription = async () => {
    if (!formData.title || !formData.category) return;
    setLoadingAI(true);
    const desc = await generateListingDescription(
      formData.title, 
      formData.category, 
      formData.features.split(',')
    );
    const price = await suggestPrice(formData.title);
    
    setFormData(prev => ({ ...prev, description: desc, price: price !== "0" ? price : prev.price }));
    setLoadingAI(false);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="fixed inset-0 z-40 bg-gray-50 dark:bg-gray-950 flex flex-col animate-in slide-in-from-bottom duration-300 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 px-4 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm sticky top-0 z-10 transition-colors">
        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-gray-700 dark:text-gray-300">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="font-bold text-lg text-gray-900 dark:text-white">Post New Listing</h2>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Progress Bar */}
      <div className="h-1 w-full bg-gray-200 dark:bg-gray-800">
        <div 
          className="h-full bg-ethio-green transition-all duration-500 ease-out"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 max-w-md mx-auto w-full text-gray-900 dark:text-gray-100">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-ethio-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Store className="w-8 h-8 text-ethio-green" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">What are you selling?</h3>
              <p className="text-gray-500 dark:text-gray-400">Let's verify some details about your item.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select 
                  className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-ethio-green focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option value="">Select a category</option>
                  {Object.values(CategoryType).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Toyota Corolla 2020"
                  className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-ethio-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Key Features (Comma separated)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Leather seats, Low mileage, Sunroof"
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-ethio-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                    value={formData.features}
                    onChange={e => setFormData({...formData, features: e.target.value})}
                  />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-ethio-green/5 to-ethio-yellow/5 dark:from-ethio-green/10 dark:to-ethio-yellow/10 p-6 rounded-2xl border border-ethio-green/10 dark:border-ethio-green/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-ethio-yellow" /> 
                  AI Assistant
                </h3>
                <button 
                  onClick={handleGenerateDescription}
                  disabled={loadingAI || !formData.title}
                  className="text-xs font-bold bg-black dark:bg-white text-white dark:text-black px-3 py-1.5 rounded-full hover:opacity-80 disabled:opacity-50 transition"
                >
                  {loadingAI ? 'Thinking...' : 'Auto-Fill'}
                </button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Use Gemini to instantly write a professional description and suggest a price.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price (ETB)</label>
              <input 
                type="text" 
                placeholder="0.00"
                className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-ethio-green outline-none font-mono bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea 
                rows={6}
                className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-ethio-green outline-none resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-10 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer group">
               <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition border border-gray-100 dark:border-gray-700">
                 <Upload className="w-8 h-8 text-ethio-green" />
               </div>
               <p className="font-medium text-gray-900 dark:text-white">Upload Photos</p>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Tap to select from gallery</p>
               <input type="file" className="hidden" />
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl flex items-start gap-3 text-left border border-yellow-100 dark:border-yellow-900/20">
                <div className="bg-yellow-100 dark:bg-yellow-900/30 p-1.5 rounded-full">
                    <Sparkles className="w-4 h-4 text-yellow-700 dark:text-yellow-500" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-400">Boost your listing?</h4>
                    <p className="text-xs text-yellow-700 dark:text-yellow-500/80 mt-1">Get 10x more views by promoting this ad for just 50 ETB/day.</p>
                </div>
                <input type="checkbox" className="ml-auto w-5 h-5 text-ethio-green rounded focus:ring-ethio-green" />
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors">
        <div className="flex gap-3 max-w-md mx-auto">
          {step > 1 && (
             <button 
               onClick={prevStep}
               className="px-6 py-3 rounded-xl font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
             >
               Back
             </button>
          )}
          <button 
            onClick={step === 3 ? onClose : nextStep}
            className="flex-1 px-6 py-3 rounded-xl font-bold text-white bg-ethio-green hover:bg-green-700 shadow-lg shadow-green-200 dark:shadow-green-900/20 transition flex items-center justify-center gap-2"
          >
            {step === 3 ? (
                <>
                    <CheckCircle2 size={20} /> Publish Now
                </>
            ) : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostWizard;