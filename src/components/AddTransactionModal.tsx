import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose
}) => {
  const { addTransaction } = useFinance();
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'debit' | 'credit'>('debit');
  const [category, setCategory] = useState('Food & Dining');
  const [date, setDate] = useState('2026-05-22');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchant || !amount) return;

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) return;

    // Credit is positive income, debit is negative expense
    const finalAmount = type === 'credit' ? numericAmount : -numericAmount;

    addTransaction({
      accountId: type === 'credit' ? 'acc-checking' : 'acc-credit',
      category: type === 'credit' ? 'Income' : category,
      transactionDate: date,
      description: `${type === 'credit' ? 'Deposit' : 'Purchase'} at ${merchant}`,
      merchantName: merchant,
      amount: finalAmount,
      currency: 'USD',
      isPending: false,
      isRecurring: false
    });

    // Reset form
    setMerchant('');
    setAmount('');
    setType('debit');
    setCategory('Food & Dining');
    setDate('2026-05-22');
    onClose();
  };

  const categories = [
    'Housing',
    'Food & Dining',
    'Transport',
    'Health & Wellness',
    'Entertainment',
    'Investment'
  ];

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modalContent" onClick={e => e.stopPropagation()}>
        <button className="modalClose" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i>
        </button>
        <h2 className="modalTitle">Add Transaction</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label className="formLabel">Merchant / Payee</label>
            <input
              type="text"
              className="formInput"
              placeholder="e.g. Acme Corp or Starbucks"
              value={merchant}
              onChange={e => setMerchant(e.target.value)}
              required
            />
          </div>

          <div className="formRow">
            <div className="formGroup">
              <label className="formLabel">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                className="formInput"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
              />
            </div>
            <div className="formGroup">
              <label className="formLabel">Transaction Type</label>
              <select
                className="formInput"
                value={type}
                onChange={e => setType(e.target.value as 'debit' | 'credit')}
              >
                <option value="debit">Expense (Debit)</option>
                <option value="credit">Income (Credit)</option>
              </select>
            </div>
          </div>

          <div className="formRow">
            <div className="formGroup">
              <label className="formLabel">Category</label>
              <select
                className="formInput"
                value={category}
                onChange={e => setCategory(e.target.value)}
                disabled={type === 'credit'}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="formGroup">
              <label className="formLabel">Date</label>
              <input
                type="date"
                className="formInput"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn primary"
            style={{ width: '100%', marginTop: '10px', justifyContent: 'center' }}
          >
            <i className="fa-solid fa-plus"></i> Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};
