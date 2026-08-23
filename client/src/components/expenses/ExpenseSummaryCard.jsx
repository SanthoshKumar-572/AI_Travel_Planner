import React from 'react';

export const ExpenseSummaryCard = ({ totalSpent, title = "Expense Tracker", subtitle = "Log expenses and manage trip budgets across categories." }) => {
  return (
    <div className="bg-white border border-surface-container-high rounded-2xl p-6 shadow-sm flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold text-primary mb-1">{title}</h1>
        <p className="text-xs text-on-surface-variant">{subtitle}</p>
      </div>
      <div className="text-right">
        <span className="text-xs text-outline block">Total Logged</span>
        <span className="text-2xl font-bold text-secondary">₹{totalSpent.toLocaleString()}</span>
      </div>
    </div>
  );
};
