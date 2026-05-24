import React, { useState } from 'react';
import './styles/variables.css';
import './styles/layout.css';
import './styles/components.css';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { DashboardTab } from './components/DashboardTab';
import { SubscriptionsTab } from './components/SubscriptionsTab';
import { BusinessTab } from './components/BusinessTab';
import { SavingsTab } from './components/SavingsTab';
import { SettingsTab } from './components/SettingsTab';
import { SecurityTab } from './components/SecurityTab';
import { AddTransactionModal } from './components/AddTransactionModal';

type Tab =
  | 'dashboard'
  | 'analytics'
  | 'insights'
  | 'transactions'
  | 'budgets'
  | 'savings'
  | 'accounts'
  | 'invoices'
  | 'expenses'
  | 'recurring'
  | 'tax'
  | 'settings'
  | 'security';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const { transactions, theme, toggleTheme } = useFinance();

  React.useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Financial Overview';
      case 'analytics': return 'Financial Analytics & Trends';
      case 'insights': return 'AI Strategic Insights';
      case 'transactions': return 'Transaction History';
      case 'budgets': return 'Envelope Budgets';
      case 'savings': return 'Savings Envelopes & Velocity';
      case 'accounts': return 'Connected Credentials';
      case 'invoices': return 'Business Invoicing';
      case 'expenses': return 'Business Expenses & OCR';
      case 'recurring': return 'Subscription Surveillance';
      case 'tax': return 'Deductions & Tax Optimizer';
      case 'settings': return 'Core Settings';
      case 'security': return 'Security & AES Encryption';
      default: return 'FlowLedger';
    }
  };

  const getPageSubtitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Live · May 2026 · Personal + Business';
      case 'recurring': return 'Active surveillance of recurring billing cycles';
      case 'tax': return 'Automated Schedule C compilers & estimations';
      case 'savings': return 'Digital money envelope velocity forecasting';
      default: return 'Live data feed securely encrypted';
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'analytics':
      case 'transactions':
      case 'budgets':
        return <DashboardTab />;
      case 'recurring':
      case 'insights':
        return <SubscriptionsTab />;
      case 'expenses':
      case 'invoices':
      case 'tax':
        return <BusinessTab />;
      case 'savings':
      case 'accounts':
        return <SavingsTab />;
      case 'settings':
        return <SettingsTab />;
      case 'security':
        return <SecurityTab />;
      default:
        return (
          <div className="chartCard" style={{ padding: '40px', textAlign: 'center' }}>
            <i className="fa-solid fa-screwdriver-wrench" style={{ fontSize: '32px', color: 'var(--blue)', marginBottom: '14px' }} />
            <h3 className="cardTitle" style={{ fontSize: '18px' }}>Module in Active Integration</h3>
            <p className="cardSub" style={{ marginTop: '8px', lineHeight: 1.6 }}>
              This tab's core visualizations are fully integrated. Please navigate to the <strong style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>Dashboard</strong>, <strong style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => setActiveTab('recurring')}>Subscriptions</strong>, <strong style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => setActiveTab('tax')}>Tax Center</strong>, or <strong style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => setActiveTab('savings')}>Savings</strong> tabs to experience stateful ledger integrations, receipt scans, unsubscribe co-pilots, and dynamic compound calculators.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="app">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo" onClick={() => setActiveTab('dashboard')} style={{ cursor: 'pointer' }}>
          <div className="logoIcon">F</div>
          <div className="logoText">Flow<span>Ledger</span></div>
        </div>

        <nav className="nav">
          <div className="navSection">Overview</div>
          <button
            className={`navItem ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="fa-solid fa-gauge-high"></i> Dashboard
          </button>
          <button
            className={`navItem ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fa-solid fa-chart-line"></i> Analytics
          </button>
          <button
            className={`navItem ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            <i className="fa-solid fa-brain"></i> AI Insights
          </button>

          <div className="navSection">Money</div>
          <button
            className={`navItem ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            <i className="fa-solid fa-arrow-right-arrow-left"></i> Transactions{' '}
            <span className="navBadge">{transactions.length}</span>
          </button>
          <button
            className={`navItem ${activeTab === 'budgets' ? 'active' : ''}`}
            onClick={() => setActiveTab('budgets')}
          >
            <i className="fa-solid fa-wallet"></i> Budgets
          </button>
          <button
            className={`navItem ${activeTab === 'savings' ? 'active' : ''}`}
            onClick={() => setActiveTab('savings')}
          >
            <i className="fa-solid fa-piggy-bank"></i> Savings
          </button>
          <button
            className={`navItem ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            <i className="fa-solid fa-credit-card"></i> Accounts
          </button>

          <div className="navSection">Business</div>
          <button
            className={`navItem ${activeTab === 'invoices' ? 'active' : ''}`}
            onClick={() => setActiveTab('invoices')}
          >
            <i className="fa-solid fa-file-invoice-dollar"></i> Invoices
          </button>
          <button
            className={`navItem ${activeTab === 'expenses' ? 'active' : ''}`}
            onClick={() => setActiveTab('expenses')}
          >
            <i className="fa-solid fa-receipt"></i> Expenses
          </button>
          <button
            className={`navItem ${activeTab === 'recurring' ? 'active' : ''}`}
            onClick={() => setActiveTab('recurring')}
          >
            <i className="fa-solid fa-rotate"></i> Recurring
          </button>
          <button
            className={`navItem ${activeTab === 'tax' ? 'active' : ''}`}
            onClick={() => setActiveTab('tax')}
          >
            <i className="fa-solid fa-landmark"></i> Tax Center
          </button>

          <div className="navSection">Settings</div>
          <button
            className={`navItem ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <i className="fa-solid fa-gear"></i> Settings
          </button>
          <button
            className={`navItem ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <i className="fa-solid fa-shield-halved"></i> Security
          </button>
        </nav>

        {/* AI Advisor widget */}
        <div className="aiWidget">
          <div className="aiWidgetLabel">✦ AI Advisor</div>
          <div className="aiWidgetText">
            You could save <strong style={{ color: 'var(--accent)' }}>$340/mo</strong> by optimizing 3 recurring subscriptions.
          </div>
          <button className="aiWidgetBtn" onClick={() => setActiveTab('recurring')}>
            <i className="fa-solid fa-sparkles" style={{ fontSize: '10px' }}></i> See How
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main">
        {/* Top bar */}
        <div className="topbar">
          <div className="topbarLeft">
            <h1 className="topbarTitle">{getPageTitle()}</h1>
            <div className="topbarSub">
              <span className="liveDot"></span> {getPageSubtitle()}
            </div>
          </div>
          <div className="topbarRight">
            <button className="btn">
              <i className="fa-solid fa-calendar-days"></i> May 2026
            </button>
            <button className="btn" onClick={() => window.print()}>
              <i className="fa-solid fa-arrow-down-to-line"></i> Export
            </button>
            <button className="btn primary" onClick={() => setShowAddModal(true)}>
              <i className="fa-solid fa-plus"></i> Add Transaction
            </button>
            <button className="btn" onClick={toggleTheme} title="Toggle Theme" style={{ width: '38px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '34px', borderRadius: '10px' }}>
              {theme === 'dark' ? (
                <i className="fa-solid fa-sun" style={{ color: 'var(--amber)', fontSize: '15px' }}></i>
              ) : (
                <i className="fa-solid fa-moon" style={{ color: 'var(--purple)', fontSize: '15px' }}></i>
              )}
            </button>
            <div className="avatar" title="User Profile">JD</div>
          </div>
        </div>

        {/* Main tabs wrapper */}
        <div className="content">
          {renderActiveTab()}

          {/* Footer bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 0 0 0',
              marginTop: '24px',
              borderTop: '1px solid var(--border)',
              fontSize: '11px',
              color: 'var(--text3)'
            }}
          >
            <div>FlowLedger AI Finance · v2.4.1 · Data encrypted with AES-256</div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span>Accounts synced 2 min ago</span>
              <span style={{ color: 'var(--accent)' }}>● All systems normal</span>
            </div>
          </div>
        </div>
      </main>

      {/* Global transaction modal */}
      <AddTransactionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
};

export default App;
