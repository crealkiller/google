export interface Transaction {
  id: string;
  accountId: string;
  category: string;
  transactionDate: string;
  description: string;
  merchantName: string;
  amount: number; // positive = credit (income), negative = debit (expense)
  currency: string;
  isPending: boolean;
  isRecurring: boolean;
}

export interface Budget {
  id: string;
  category: string;
  limitAmount: number;
  spentAmount: number;
  colorHex: string;
}

export interface Subscription {
  id: string;
  merchantName: string;
  amount: number;
  billingCycle: string;
  nextBillingDate: string;
  status: 'active' | 'canceled' | 'negotiating';
  iconClass: string;
  colorHex: string;
  category: string;
}

export interface Invoice {
  id: string;
  clientName: string;
  clientEmail: string;
  invoiceNumber: string;
  subtotal: number;
  taxRate: number;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
}

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    accountId: 'acc-checking',
    category: 'Housing',
    transactionDate: '2026-05-18',
    description: 'Rent Payment - May 2026',
    merchantName: 'Rent - May',
    amount: -2100.00,
    currency: 'USD',
    isPending: false,
    isRecurring: true
  },
  {
    id: 'tx-2',
    accountId: 'acc-checking',
    category: 'Income',
    transactionDate: '2026-05-21',
    description: 'Direct Deposit Acme Corp Freelance Contract',
    merchantName: 'Client Payment — Acme',
    amount: 5200.00,
    currency: 'USD',
    isPending: false,
    isRecurring: false
  },
  {
    id: 'tx-3',
    accountId: 'acc-credit',
    category: 'Food & Dining',
    transactionDate: '2026-05-20',
    description: 'Dinner at The Spiced Plate Restaurant',
    merchantName: 'The Spiced Plate',
    amount: -84.50,
    currency: 'USD',
    isPending: false,
    isRecurring: false
  },
  {
    id: 'tx-4',
    accountId: 'acc-credit',
    category: 'Transport',
    transactionDate: '2026-05-19',
    description: 'Fuel Refill Shell Station',
    merchantName: 'Shell Station',
    amount: -62.10,
    currency: 'USD',
    isPending: false,
    isRecurring: false
  },
  {
    id: 'tx-5',
    accountId: 'acc-credit',
    category: 'Subscriptions',
    transactionDate: '2026-05-22',
    description: 'Amazon Prime Membership Monthly Fee',
    merchantName: 'Amazon Prime',
    amount: -14.99,
    currency: 'USD',
    isPending: false,
    isRecurring: true
  },
  {
    id: 'tx-6',
    accountId: 'acc-investing',
    category: 'Investment',
    transactionDate: '2026-05-17',
    description: 'Vanguard Total Stock Market Index Fund Dividend',
    merchantName: 'Dividend — VTSAX',
    amount: 342.80,
    currency: 'USD',
    isPending: false,
    isRecurring: true
  },
  {
    id: 'tx-7',
    accountId: 'acc-credit',
    category: 'Food & Dining',
    transactionDate: '2026-05-15',
    description: 'Trader Joe\'s Grocery Shopping',
    merchantName: 'Trader Joe\'s',
    amount: -145.20,
    currency: 'USD',
    isPending: false,
    isRecurring: false
  },
  {
    id: 'tx-8',
    accountId: 'acc-credit',
    category: 'Entertainment',
    transactionDate: '2026-05-14',
    description: 'Netflix Monthly Subscription',
    merchantName: 'Netflix',
    amount: -19.99,
    currency: 'USD',
    isPending: false,
    isRecurring: true
  },
  {
    id: 'tx-9',
    accountId: 'acc-checking',
    category: 'Health & Wellness',
    transactionDate: '2026-05-12',
    description: 'Equinox Gym Membership',
    merchantName: 'Equinox Fitness',
    amount: -250.00,
    currency: 'USD',
    isPending: false,
    isRecurring: true
  },
  {
    id: 'tx-10',
    accountId: 'acc-credit',
    category: 'Health & Wellness',
    transactionDate: '2026-05-10',
    description: 'CVS Pharmacy Prescription',
    merchantName: 'CVS Pharmacy',
    amount: -45.00,
    currency: 'USD',
    isPending: false,
    isRecurring: false
  }
];

export const initialBudgets: Budget[] = [
  { id: 'b-1', category: 'Housing', limitAmount: 2200, spentAmount: 2100, colorHex: '#6ee7b7' },
  { id: 'b-2', category: 'Food & Dining', limitAmount: 700, spentAmount: 980, colorHex: '#f87171' },
  { id: 'b-3', category: 'Transport', limitAmount: 800, spentAmount: 620, colorHex: '#60a5fa' },
  { id: 'b-4', category: 'Health & Wellness', limitAmount: 500, spentAmount: 430, colorHex: '#a78bfa' },
  { id: 'b-5', category: 'Entertainment', limitAmount: 400, spentAmount: 210, colorHex: '#fbbf24' },
  { id: 'b-6', category: 'Savings Goal', limitAmount: 8000, spentAmount: 8420, colorHex: '#6ee7b7' }
];

export const initialSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    merchantName: 'Amazon Prime',
    amount: 14.99,
    billingCycle: 'monthly',
    nextBillingDate: '2026-06-22',
    status: 'active',
    iconClass: 'fa-brands fa-amazon',
    colorHex: '#60a5fa',
    category: 'Shopping'
  },
  {
    id: 'sub-2',
    merchantName: 'Netflix',
    amount: 19.99,
    billingCycle: 'monthly',
    nextBillingDate: '2026-06-14',
    status: 'active',
    iconClass: 'fa-brands fa-youtube', // Fallback for streaming
    colorHex: '#f87171',
    category: 'Entertainment'
  },
  {
    id: 'sub-3',
    merchantName: 'Spotify Family',
    amount: 16.99,
    billingCycle: 'monthly',
    nextBillingDate: '2026-06-05',
    status: 'active',
    iconClass: 'fa-brands fa-spotify',
    colorHex: '#6ee7b7',
    category: 'Music'
  },
  {
    id: 'sub-4',
    merchantName: 'Adobe Creative Cloud',
    amount: 54.99,
    billingCycle: 'monthly',
    nextBillingDate: '2026-06-01',
    status: 'active',
    iconClass: 'fa-solid fa-paintbrush',
    colorHex: '#a78bfa',
    category: 'Design Tools'
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'inv-1',
    clientName: 'Acme Corp',
    clientEmail: 'billing@acme.com',
    invoiceNumber: 'INV-2026-001',
    subtotal: 5000.00,
    taxRate: 0.04,
    totalAmount: 5200.00,
    status: 'paid',
    issueDate: '2026-05-15',
    dueDate: '2026-05-30'
  },
  {
    id: 'inv-2',
    clientName: 'Globex Consulting',
    clientEmail: 'finance@globex.com',
    invoiceNumber: 'INV-2026-002',
    subtotal: 3500.00,
    taxRate: 0.00,
    totalAmount: 3500.00,
    status: 'sent',
    issueDate: '2026-05-18',
    dueDate: '2026-06-18'
  },
  {
    id: 'inv-3',
    clientName: 'Initech Inc',
    clientEmail: 'lumbergh@initech.com',
    invoiceNumber: 'INV-2026-003',
    subtotal: 1200.00,
    taxRate: 0.08,
    totalAmount: 1296.00,
    status: 'overdue',
    issueDate: '2026-04-10',
    dueDate: '2026-05-10'
  }
];
