import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';

export const SubscriptionsTab: React.FC = () => {
  const { subscriptions, toggleSubscriptionCancel } = useFinance();
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [cancelProgress, setCancelProgress] = useState(0);
  const [cancelStep, setCancelStep] = useState('');

  // 1. Calculations
  const activeSubs = subscriptions.filter(s => s.status === 'active');
  const monthlyTotal = activeSubs.reduce((sum, s) => sum + s.amount, 0);
  const annualTotal = monthlyTotal * 12;

  const canceledSubs = subscriptions.filter(s => s.status === 'canceled');
  const monthlySavings = canceledSubs.reduce((sum, s) => sum + s.amount, 0);
  const annualSavings = monthlySavings * 12;

  // 2. Cancellation Simulation Effect
  useEffect(() => {
    if (!cancelingId) return;

    const sub = subscriptions.find(s => s.id === cancelingId);
    if (!sub) return;

    setCancelProgress(0);
    setCancelStep('Initializing Unsubscribe Co-pilot...');

    const interval = setInterval(() => {
      setCancelProgress(prev => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          toggleSubscriptionCancel(cancelingId);
          setCancelingId(null);
          setCancelStep('');
          return 100;
        }

        // Dynamic step texts
        if (next < 25) {
          setCancelStep(`Mapping ${sub.merchantName} cancel endpoints...`);
        } else if (next < 50) {
          setCancelStep(`Drafting formal legal cancellation letter...`);
        } else if (next < 75) {
          setCancelStep(`Transmitting digitally to support@${sub.merchantName.toLowerCase().replace(/\s+/g, '')}.com...`);
        } else {
          setCancelStep(`Securing final unsubscribe confirmation...`);
        }

        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [cancelingId]);

  const handleCancelClick = (id: string) => {
    if (cancelingId) return; // one cancellation at a time
    const sub = subscriptions.find(s => s.id === id);
    if (!sub) return;

    if (sub.status === 'canceled') {
      // Re-activate immediately
      toggleSubscriptionCancel(id);
    } else {
      setCancelingId(id);
    }
  };

  return (
    <div>
      {/* Metrics Row */}
      <div className="kpiGrid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpiCard blue">
          <i className="fa-solid fa-rotate kpiIcon"></i>
          <div className="kpiLabel">Active Subscriptions</div>
          <div className="kpiValue">{activeSubs.length} services</div>
          <span className="kpiDelta up">
            Monthly run-rate: ${monthlyTotal.toFixed(2)}
          </span>
        </div>
        <div className="kpiCard red">
          <i className="fa-solid fa-credit-card kpiIcon"></i>
          <div className="kpiLabel">Annual Sub Cost</div>
          <div className="kpiValue">${annualTotal.toFixed(2)}</div>
          <span className="kpiDelta down" style={{ color: 'var(--red)', background: 'var(--red-dim)' }}>
            Leaking ~${(annualTotal/365).toFixed(2)}/day
          </span>
        </div>
        <div className="kpiCard green">
          <i className="fa-solid fa-sparkles kpiIcon" style={{ color: 'var(--accent)' }}></i>
          <div className="kpiLabel">Co-Pilot Direct Savings</div>
          <div className="kpiValue" style={{ color: 'var(--accent)' }}>${annualSavings.toFixed(2)}/yr</div>
          <span className="kpiDelta up">
            Saved ${monthlySavings.toFixed(2)}/mo so far
          </span>
        </div>
      </div>

      {/* Subscription Ledger Card */}
      <div className="chartCard" style={{ marginBottom: '20px' }}>
        <div className="cardHeader">
          <div>
            <h3 className="cardTitle">Active & Recurring Billing Ledger</h3>
            <p className="cardSub">Continuous leak surveillance engine</p>
          </div>
        </div>

        <table className="invoiceTable">
          <thead>
            <tr>
              <th>Service</th>
              <th>Category</th>
              <th>Frequency</th>
              <th>Monthly Cost</th>
              <th>Next Renewal</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map(sub => {
              const isCanceling = cancelingId === sub.id;
              return (
                <tr key={sub.id} style={{ opacity: sub.status === 'canceled' ? 0.4 : 1 }}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      className="txIcon"
                      style={{
                        background: 'var(--bg3)',
                        color: sub.colorHex,
                        width: '30px',
                        height: '30px',
                        borderRadius: '6px'
                      }}
                    >
                      <i className={sub.iconClass}></i>
                    </div>
                    <span style={{ fontWeight: 500 }}>{sub.merchantName}</span>
                  </td>
                  <td>{sub.category}</td>
                  <td style={{ textTransform: 'capitalize' }}>{sub.billingCycle}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${sub.amount.toFixed(2)}</td>
                  <td>{sub.nextBillingDate}</td>
                  <td>
                    <span
                      className={`badge ${
                        sub.status === 'active' ? 'paid' : 'overdue'
                      }`}
                    >
                      {sub.status === 'active' ? 'Active' : 'Canceled'}
                    </span>
                  </td>
                  <td>
                    <button
                      className={`btn sm ${sub.status === 'active' ? 'danger' : 'primary'}`}
                      onClick={() => handleCancelClick(sub.id)}
                      disabled={cancelingId !== null && !isCanceling}
                    >
                      {sub.status === 'active' ? (
                        <>
                          <i className="fa-solid fa-ban" /> Cancel
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-rotate-left" /> Re-activate
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Cancellation Simulation Area */}
        {cancelingId && (
          <div className="coPilotOverlay">
            <h4
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: '13px',
                color: 'var(--red)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <i className="fa-solid fa-robot animate-pulse" /> AI Unsubscribe Co-Pilot Active
            </h4>
            <p style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '4px' }}>
              {cancelStep}
            </p>
            <div className="progressContainer">
              <div className="progressBar" style={{ width: `${cancelProgress}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Subscription Advice widget */}
      <div className="aiInsightCard" style={{ border: '1px solid rgba(110,231,183,0.2)' }}>
        <div className="aiBadge success" style={{ marginBottom: '6px' }}>✦ AI Advisor Recommendation</div>
        <p className="aiInsightText" style={{ fontSize: '13.5px' }}>
          Our subscription detector has verified that <strong style={{ color: 'var(--accent)' }}>Netflix Premium</strong> and <strong style={{ color: 'var(--accent)' }}>Adobe Creative Cloud</strong> have had zero active usage tags logged in the past 45 days. Canceling both will instantly secure a cash-flow buffer of <strong style={{ color: 'var(--accent)' }}>$74.98/mo ($899.76/yr)</strong>.
        </p>
      </div>
    </div>
  );
};
