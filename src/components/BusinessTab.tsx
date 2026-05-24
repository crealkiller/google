import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

export const BusinessTab: React.FC = () => {
  const {
    transactions,
    invoices,
    addInvoice,
    businessWriteOffs,
    toggleBusinessWriteOff,
    addTransaction
  } = useFinance();

  // Invoicing state
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [invoiceNum, setInvoiceNum] = useState('INV-2026-004');
  const [subtotal, setSubtotal] = useState('');
  const [taxRate, setTaxRate] = useState('0.08'); // default 8%

  // OCR Scanner state
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState('');
  const [scannedTx, setScannedTx] = useState<{ merchant: string; amount: number; date: string } | null>(null);

  // 1. Calculations
  const unpaidInvoices = invoices.filter(inv => inv.status !== 'paid');
  const outstandingInvoiced = unpaidInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);

  const businessExpenses = transactions.filter(t => t.amount < 0);
  const writeOffTransactions = businessExpenses.filter(t => businessWriteOffs.includes(t.id));
  const totalWriteOffs = writeOffTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  // Assume standard tax rate of 25% for small business tax bracket
  const projectedTaxSavings = totalWriteOffs * 0.25;
  const baseQuarterlyEstimated = 3500.00;
  const finalQuarterlyTaxDue = Math.max(0, baseQuarterlyEstimated - projectedTaxSavings);

  // Handlers
  const handleInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !subtotal) return;

    addInvoice({
      clientName,
      clientEmail,
      invoiceNumber: invoiceNum,
      subtotal: parseFloat(subtotal),
      taxRate: parseFloat(taxRate),
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 30 days out
    });

    // Reset
    setClientName('');
    setClientEmail('');
    setInvoiceNum(`INV-2026-00${invoices.length + 2}`);
    setSubtotal('');
    setShowInvoiceModal(false);
  };

  const startReceiptScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScannedTx(null);
    setScanStep('Uploading receipt image to AWS S3 securely...');

    setTimeout(() => {
      setScanStep('Extracting structural layout fields using AI OCR...');
      setTimeout(() => {
        setScanStep('Matching line items to business tax registry...');
        setTimeout(() => {
          const mockResult = {
            merchant: 'Starbucks Office Coffee',
            amount: 14.50,
            date: '2026-05-22'
          };
          setScannedTx(mockResult);
          setIsScanning(false);
          setScanStep('');

          // Automatically inject as a transaction in context!
          addTransaction({
            accountId: 'acc-credit',
            category: 'Food & Dining',
            transactionDate: mockResult.date,
            description: 'AI OCR Extracted Starbucks Coffee Receipt',
            merchantName: mockResult.merchant,
            amount: -mockResult.amount,
            currency: 'USD',
            isPending: false,
            isRecurring: false
          });
        }, 1200);
      }, 1000);
    }, 800);
  };

  return (
    <div>
      {/* Metrics Row */}
      <div className="kpiGrid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpiCard blue">
          <i className="fa-solid fa-file-invoice-dollar kpiIcon"></i>
          <div className="kpiLabel">Accounts Receivable</div>
          <div className="kpiValue">${outstandingInvoiced.toLocaleString()}</div>
          <span className="kpiDelta up">
            {unpaidInvoices.length} invoices pending payment
          </span>
        </div>
        <div className="kpiCard purple">
          <i className="fa-solid fa-calculator kpiIcon"></i>
          <div className="kpiLabel">Tax Deductions logged</div>
          <div className="kpiValue">${totalWriteOffs.toLocaleString()}</div>
          <span className="kpiDelta up" style={{ color: 'var(--accent)', background: 'var(--accent-dim)' }}>
            Projected Savings: ${projectedTaxSavings.toFixed(2)}
          </span>
        </div>
        <div className="kpiCard green">
          <i className="fa-solid fa-landmark kpiIcon"></i>
          <div className="kpiLabel">Est. Q2 Tax Due</div>
          <div className="kpiValue">${finalQuarterlyTaxDue.toLocaleString()}</div>
          <span className="kpiDelta up" style={{ color: 'var(--accent)', background: 'var(--accent-dim)' }}>
            Decreased from $3,500 base
          </span>
        </div>
      </div>

      <div className="chartRow">
        {/* Invoice Management Card */}
        <div className="chartCard" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Business Invoices</h3>
              <p className="cardSub">Accounts receivable tracking ledger</p>
            </div>
            <button className="btn primary sm" onClick={() => setShowInvoiceModal(true)}>
              <i className="fa-solid fa-plus" /> Issue Invoice
            </button>
          </div>

          <div style={{ overflowX: 'auto', flex: 1 }}>
            <table className="invoiceTable">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Client</th>
                  <th>Total Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{inv.invoiceNumber}</td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{inv.clientName}</div>
                      <div style={{ fontSize: '10px', color: 'var(--text3)' }}>{inv.clientEmail}</div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>${inv.totalAmount.toFixed(2)}</td>
                    <td>{inv.dueDate}</td>
                    <td>
                      <span className={`badge ${
                        inv.status === 'paid' ? 'paid' : inv.status === 'overdue' ? 'overdue' : 'pending'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deductions & Write-offs checklist */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Schedule C Deductions</h3>
              <p className="cardSub">Toggle write-offs to adjust estimated tax</p>
            </div>
          </div>

          <div className="txList" style={{ maxHeight: '350px' }}>
            {businessExpenses.map(tx => {
              const isChecked = businessWriteOffs.includes(tx.id);
              return (
                <div key={tx.id} className="txItem" style={{ borderBottom: '1px solid var(--border)' }}>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleBusinessWriteOff(tx.id)}
                    style={{
                      width: '16px',
                      height: '16px',
                      accentColor: 'var(--accent)',
                      cursor: 'pointer',
                      marginRight: '8px'
                    }}
                    title="Toggle business write-off"
                  />
                  <div className="txInfo">
                    <div className="txName" style={{ textDecoration: isChecked ? 'line-through' : 'none' }}>
                      {tx.merchantName}
                    </div>
                    <div className="txMeta">{tx.category} · {tx.transactionDate}</div>
                  </div>
                  <div className="txAmount debit" style={{ color: isChecked ? 'var(--accent)' : 'var(--text)' }}>
                    -${Math.abs(tx.amount).toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* OCR Simulator section */}
      <div className="chartCard" style={{ marginBottom: '20px' }}>
        <div className="cardHeader">
          <div>
            <h3 className="cardTitle">AI OCR Receipt Scanner</h3>
            <p className="cardSub">Direct expense ingestion simulator</p>
          </div>
        </div>

        <div className="dropZone" onClick={startReceiptScan}>
          {isScanning ? (
            <div className="scanOverlay">
              <div className="scanLine" />
              <i className="fa-solid fa-spinner fa-spin dropZoneIcon" style={{ color: 'var(--accent)' }} />
              <div className="dropZoneTitle" style={{ color: 'var(--accent)' }}>AI OCR Ingesting...</div>
              <div className="dropZoneSub">{scanStep}</div>
            </div>
          ) : (
            <>
              <i className="fa-solid fa-cloud-arrow-up dropZoneIcon" />
              <div className="dropZoneTitle">Click to upload or drag receipt photo</div>
              <div className="dropZoneSub">Supports PDF, PNG, JPG · Max 5MB</div>
            </>
          )}
        </div>

        {scannedTx && (
          <div
            className="aiInsightCard"
            style={{
              background: 'var(--bg3)',
              border: '1px solid var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 18px',
              animation: 'scaleUp 0.3s ease'
            }}
          >
            <div>
              <h4 style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: 600 }}>
                ✦ Receipt Successfully Scanned & Ingested!
              </h4>
              <p style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px' }}>
                Merchant: {scannedTx.merchant} · Date: {scannedTx.date}
              </p>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent)',
                fontWeight: 600,
                fontSize: '16px'
              }}
            >
              -${scannedTx.amount.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      {/* Invoice Modal Popup */}
      {showInvoiceModal && (
        <div className="modalOverlay" onClick={() => setShowInvoiceModal(false)}>
          <div className="modalContent" onClick={e => e.stopPropagation()}>
            <button className="modalClose" onClick={() => setShowInvoiceModal(false)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h2 className="modalTitle">Issue Business Invoice</h2>
            
            <form onSubmit={handleInvoiceSubmit}>
              <div className="formGroup">
                <label className="formLabel">Client / Company Name</label>
                <input
                  type="text"
                  className="formInput"
                  placeholder="e.g. Globex Consulting"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  required
                />
              </div>

              <div className="formGroup">
                <label className="formLabel">Client Billing Email</label>
                <input
                  type="email"
                  className="formInput"
                  placeholder="e.g. billing@globex.com"
                  value={clientEmail}
                  onChange={e => setClientEmail(e.target.value)}
                  required
                />
              </div>

              <div className="formRow">
                <div className="formGroup">
                  <label className="formLabel">Invoice Number</label>
                  <input
                    type="text"
                    className="formInput"
                    value={invoiceNum}
                    onChange={e => setInvoiceNum(e.target.value)}
                    required
                  />
                </div>
                <div className="formGroup">
                  <label className="formLabel">Tax Rate</label>
                  <select
                    className="formInput"
                    value={taxRate}
                    onChange={e => setTaxRate(e.target.value)}
                  >
                    <option value="0.00">0% (Exempt)</option>
                    <option value="0.04">4% (State)</option>
                    <option value="0.08">8% (Standard)</option>
                    <option value="0.12">12% (VAT)</option>
                  </select>
                </div>
              </div>

              <div className="formGroup">
                <label className="formLabel">Invoice Subtotal ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  className="formInput"
                  placeholder="0.00"
                  value={subtotal}
                  onChange={e => setSubtotal(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn primary"
                style={{ width: '100%', marginTop: '10px', justifyContent: 'center' }}
              >
                <i className="fa-solid fa-paper-plane" /> Issue Invoice
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
