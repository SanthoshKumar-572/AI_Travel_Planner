import React from 'react';

export const WizardProgressHeader = ({ step, totalSteps = 4, onStepClick }) => {
  return (
    <div className="bg-white border border-surface-container-high rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider block">Step {step} of {totalSteps}</span>
          <h2 className="text-lg font-bold text-primary">
            {step === 1 && 'Where & When are you traveling?'}
            {step === 2 && 'Who is traveling & What is your budget?'}
            {step === 3 && 'Stays, Transport & Food Preferences'}
            {step === 4 && 'Interests, Pace & Final Review'}
          </h2>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
            <button
              key={s}
              onClick={() => s < step && onStepClick && onStepClick(s)}
              className={`h-2.5 rounded-full transition-all ${
                s === step
                  ? 'w-8 bg-secondary'
                  : s < step
                  ? 'w-2.5 bg-secondary/40 cursor-pointer'
                  : 'w-2.5 bg-surface-container-high'
              }`}
              title={`Step ${s}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
