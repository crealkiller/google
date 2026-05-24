import React, { useState } from 'react';

export const SettingsTab: React.FC = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@google.com',
    currency: 'USD ($)',
    monthlyTarget: '15000'
  });

  const [toast, setToast] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncHealth, setSyncHealth] = useState(98);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('✦ Profile configurations updated successfully!');
  };

  const handleSyncNow = () => {
    setIsSyncing(true);
    setSyncHealth(25); // momentarily drops to simulate credential re-verification
    setTimeout(() => {
      setIsSyncing(false);
      setSyncHealth(100); // restores to 100%
      showToast('✦ Bank sync re-authenticated and fully synced (100% health)!');
    }, 2000);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all transactions, invoices, and settings? This will reset FlowLedger to seed defaults.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div style={{ animation: 'fadeUp 0.4s ease both' }}>
      {toast && (
        <div
          className="aiInsightCard"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 1000,
            background: 'rgba(110, 231, 183, 0.1)',
            borderColor: 'var(--accent)',
            color: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <i className="fa-solid fa-circle-check" />
          <span style={{ fontSize: '13px', fontWeight: 500 }}>{toast}</span>
        </div>
      )}

      <div className="chartRow" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        {/* Profile Settings */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Profile Configuration</h3>
              <p className="cardSub">Personalize your FlowLedger workspace preferences</p>
            </div>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="formGroup">
              <label className="formLabel">Full Name</label>
              <input
                type="text"
                className="formInput"
                value={profile.name}
                onChange={e => setProfile(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="formGroup">
              <label className="formLabel">Email Address</label>
              <input
                type="email"
                className="formInput"
                value={profile.email}
                onChange={e => setProfile(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div className="formRow">
              <div className="formGroup">
                <label className="formLabel">Workspace Currency</label>
                <select
                  className="formInput"
                  value={profile.currency}
                  onChange={e => setProfile(prev => ({ ...prev, currency: e.target.value }))}
                >
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                  <option>JPY (¥)</option>
                </select>
              </div>

              <div className="formGroup">
                <label className="formLabel">Monthly Revenue Target</label>
                <input
                  type="number"
                  className="formInput"
                  value={profile.monthlyTarget}
                  onChange={e => setProfile(prev => ({ ...prev, monthlyTarget: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div style={{ marginTop: '8px' }}>
              <button type="submit" className="btn primary">
                <i className="fa-solid fa-floppy-disk" /> Save Settings
              </button>
            </div>
          </form>
        </div>

        {/* System & Connections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Bank connections */}
          <div className="chartCard">
            <div className="cardHeader">
              <div>
                <h3 className="cardTitle">Sync Connections</h3>
                <p className="cardSub">Open Banking API Sync Status</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Circular SVG sync gauge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '12px',
                  background: 'var(--bg3)',
                  borderRadius: 'var(--r)',
                  border: '1px solid var(--border)',
                  marginBottom: '6px'
                }}
              >
                <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
                  <svg width="64" height="64" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="transparent"
                      stroke="var(--border)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill="transparent"
                      stroke={syncHealth > 90 ? 'var(--accent)' : syncHealth > 50 ? 'var(--amber)' : 'var(--red)'}
                      strokeWidth="5"
                      strokeDasharray="169.6"
                      strokeDashoffset={169.6 - (syncHealth / 100) * 169.6}
                      strokeLinecap="round"
                      style={{
                        transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s'
                      }}
                    />
                  </svg>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: syncHealth > 90 ? 'var(--accent)' : syncHealth > 50 ? 'var(--amber)' : 'var(--red)'
                    }}
                  >
                    {isSyncing ? (
                      <i className="fa-solid fa-arrows-rotate fa-spin" style={{ fontSize: '11px' }}></i>
                    ) : (
                      `${syncHealth}%`
                    )}
                  </div>
                </div>
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Open Banking Integrity
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: syncHealth > 90 ? 'var(--accent)' : syncHealth > 50 ? 'var(--amber)' : 'var(--red)',
                        display: 'inline-block'
                      }}
                    />
                  </h4>
                  <p style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px', lineHeight: '1.4' }}>
                    {isSyncing 
                      ? 'Negotiating secure OAuth link with Plaid servers...' 
                      : `Sync status healthy. Next check scheduled in 22 minutes.`}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  background: 'var(--bg3)',
                  borderRadius: 'var(--r)',
                  border: '1px solid var(--border)'
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>Chase Business</div>
                  <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>Account ending in ·8821</div>
                </div>
                <span className="badge paid">Active Sync</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  background: 'var(--bg3)',
                  borderRadius: 'var(--r)',
                  border: '1px solid var(--border)'
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>Plaid Sandpack API</div>
                  <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>Credential link secured</div>
                </div>
                <span className="badge paid">Active Sync</span>
              </div>

              <button
                className="btn"
                style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}
                onClick={handleSyncNow}
                disabled={isSyncing}
              >
                <i className={`fa-solid fa-arrows-rotate ${isSyncing ? 'fa-spin' : ''}`} /> {isSyncing ? 'Syncing...' : 'Sync Connections Now'}
              </button>
            </div>
          </div>

          {/* Database management */}
          <div className="chartCard" style={{ borderColor: 'rgba(248,113,113,0.2)' }}>
            <div className="cardHeader">
              <div>
                <h3 className="cardTitle" style={{ color: 'var(--red)' }}>Danger Zone</h3>
                <p className="cardSub">Permanent database state deletions</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p className="cardSub" style={{ lineHeight: 1.6, color: 'var(--text2)' }}>
                Clearing local storage deletes all customized transactions, invoices, and re-initializes mock data states instantly.
              </p>
              <button className="btn danger" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }} onClick={handleClearData}>
                <i className="fa-solid fa-trash-can" /> Hard Reset Database
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
