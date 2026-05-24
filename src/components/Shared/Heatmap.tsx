import React from 'react';
import { useFinance } from '../../context/FinanceContext';

export const Heatmap: React.FC = () => {
  const { transactions } = useFinance();

  const baseDate = new Date('2026-05-22');
  const cells = [];

  // Generate 42 cells (6 weeks) ending on May 22, 2026
  for (let i = 41; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    // Calculate total expenses for this day
    const dayExpenses = transactions
      .filter(t => t.transactionDate === dateStr && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    let intensity = 0;
    if (dayExpenses === 0) intensity = 0;
    else if (dayExpenses <= 50) intensity = 1;
    else if (dayExpenses <= 200) intensity = 2;
    else if (dayExpenses <= 1000) intensity = 3;
    else intensity = 4; // High spend threshold (usually rent or large purchases)

    cells.push({
      date: dateStr,
      spent: dayExpenses,
      intensity
    });
  }

  const colors = [
    'var(--hm-0)',
    'var(--hm-1)',
    'var(--hm-2)',
    'var(--hm-3)',
    'var(--hm-4)'
  ];

  return (
    <div className="heatmap">
      {cells.map((cell, idx) => (
        <div
          key={idx}
          className="hmCell"
          style={{ background: colors[cell.intensity] }}
          title={`${cell.date}: $${cell.spent.toFixed(2)} spent`}
        />
      ))}
    </div>
  );
};
