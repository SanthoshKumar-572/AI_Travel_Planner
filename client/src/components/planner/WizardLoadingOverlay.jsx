import React from 'react';

export const WizardLoadingOverlay = ({ generationStep, loadingSteps }) => {
  return (
    <div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center space-y-6">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 border-4 border-secondary/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
          <span className="material-symbols-outlined absolute inset-0 m-auto text-secondary text-3xl">auto_awesome</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary mb-1">Crafting Your AI Itinerary</h3>
          <p className="text-xs text-on-surface-variant font-medium">Please wait while Gemini builds your custom trip</p>
        </div>
        <div className="space-y-2 bg-surface-container-low p-4 rounded-2xl border border-surface-container-high text-left">
          {loadingSteps.map((stepText, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs">
              <span className={`material-symbols-outlined text-base ${
                idx < generationStep
                  ? 'text-emerald-500 font-bold'
                  : idx === generationStep
                  ? 'text-secondary animate-bounce font-bold'
                  : 'text-surface-variant'
              }`}>
                {idx < generationStep ? 'check_circle' : idx === generationStep ? 'rotate_right' : 'radio_button_unchecked'}
              </span>
              <span className={idx === generationStep ? 'font-bold text-primary' : idx < generationStep ? 'text-on-surface line-through opacity-70' : 'text-outline'}>
                {stepText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
