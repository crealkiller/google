import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type {
  Transaction,
  Budget,
  Subscription,
  Invoice
} from '../mockData';
import {
  initialTransactions,
  initialBudgets,
  initialSubscriptions,
  initialInvoices
} from '../mockData';

interface FinanceContextType {
  transactions: Transaction[];
  budgets: Budget[];
  subscriptions: Subscription[];
  invoices: Invoice[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addInvoice: (inv: Omit<Invoice, 'id' | 'totalAmount' | 'status'>) => void;
  updateInvoiceStatus: (id: string, status: Invoice['status']) => void;
  toggleSubscriptionCancel: (id: string) => void;
  businessWriteOffs: string[]; // transaction IDs marked as business write-offs
  toggleBusinessWriteOff: (id: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const local = localStorage.getItem('flowledger_transactions');
    return local ? JSON.parse(local) : initialTransactions;
  });

  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const local = localStorage.getItem('flowledger_subscriptions');
    return local ? JSON.parse(local) : initialSubscriptions;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const local = localStorage.getItem('flowledger_invoices');
    return local ? JSON.parse(local) : initialInvoices;
  });

  const [businessWriteOffs, setBusinessWriteOffs] = useState<string[]>(() => {
    const local = localStorage.getItem('flowledger_writeoffs');
    return local ? JSON.parse(local) : ['tx-1', 'tx-4']; // default mock write-offs
  });

  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const local = localStorage.getItem('flowledger_theme');
    return (local as 'dark' | 'light') || 'dark';
  });

  // Sync theme to localStorage
  useEffect(() => {
    localStorage.setItem('flowledger_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync to localStorage on change
  useEffect(() => {
    localStorage.setItem('flowledger_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('flowledger_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('flowledger_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('flowledger_writeoffs', JSON.stringify(businessWriteOffs));
  }, [businessWriteOffs]);

  // Dynamically recalculate budgets based on active transactions
  useEffect(() => {
    const updatedBudgets = initialBudgets.map(budget => {
      if (budget.category === 'Savings Goal') {
        // Net Savings = Total Income - Total Expenses
        const totalIncome = transactions
          .filter(t => t.amount > 0)
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter(t => t.amount < 0)
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);
        const netSavings = Math.max(0, totalIncome - totalExpenses);

        return {
          ...budget,
          spentAmount: Math.round(netSavings)
        };
      } else {
        // Sum up expenses (negative amounts) for this exact category
        const spent = transactions
          .filter(t => t.category === budget.category && t.amount < 0)
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);

        return {
          ...budget,
          spentAmount: Math.round(spent)
        };
      }
    });

    setBudgets(updatedBudgets);
  }, [transactions]);

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    // clean up write-offs
    setBusinessWriteOffs(prev => prev.filter(tid => tid !== id));
  };

  const addInvoice = (inv: Omit<Invoice, 'id' | 'totalAmount' | 'status'>) => {
    const totalAmount = inv.subtotal * (1 + inv.taxRate);
    const newInv: Invoice = {
      ...inv,
      id: `inv-${Date.now()}`,
      totalAmount: Math.round(totalAmount * 100) / 100,
      status: 'sent'
    };
    setInvoices(prev => [newInv, ...prev]);
  };

  const updateInvoiceStatus = (id: string, status: Invoice['status']) => {
    setInvoices(prev =>
      prev.map(inv => (inv.id === id ? { ...inv, status } : inv))
    );
  };

  const toggleSubscriptionCancel = (id: string) => {
    setSubscriptions(prev =>
      prev.map(sub => {
        if (sub.id === id) {
          const nextStatus = sub.status === 'active' ? 'canceled' : 'active';
          
          // Proactively inject transaction if re-activated, or delete transaction if canceled
          if (nextStatus === 'canceled') {
            // Subtract monthly bill from future simulations
          }
          
          return { ...sub, status: nextStatus };
        }
        return sub;
      })
    );
  };

  const toggleBusinessWriteOff = (id: string) => {
    setBusinessWriteOffs(prev =>
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budgets,
        subscriptions,
        invoices,
        addTransaction,
        deleteTransaction,
        addInvoice,
        updateInvoiceStatus,
        toggleSubscriptionCancel,
        businessWriteOffs,
        toggleBusinessWriteOff,
        theme,
        toggleTheme
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
