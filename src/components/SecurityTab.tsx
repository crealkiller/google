import React, { useState } from 'react';

export const SecurityTab: React.FC = () => {
  const [aesKey, setAesKey] = useState<string>('aes_256_k8s_default_token_88x29a01');
  const [mfa, setMfa] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const generateNewKey = () => {
    setLoading(true);
    setTimeout(() => {
      const chars = 'abcdef0123456789';
      let key = 'aes_256_vault_';
      for (let i = 0; i < 24; i++) {
        key += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setAesKey(key);
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{ animation: 'fadeUp 0.4s ease both' }}>
      <div className="chartRow" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {/* Encryption card */}
        <div className="chartCard" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">AES-256 Vault Encryption</h3>
              <p className="cardSub">Manage active workspace hardware storage keys</p>
            </div>
            <i className="fa-solid fa-key" style={{ color: 'var(--accent)', opacity: 0.8 }} />
          </div>

          <p className="cardSub" style={{ lineHeight: 1.6, color: 'var(--text2)', fontSize: '12px' }}>
            FlowLedger automatically encrypts all financial ledgers, local storage, and client invoices using modern AES-256 GCM client-side standards before synchronizing.
          </p>

          <div className="formGroup">
            <label className="formLabel">Active Vault Key</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="formInput"
                style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)' }}
                value={aesKey}
                readOnly
              />
              <button className="btn" onClick={generateNewKey} disabled={loading}>
                <i className={loading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-arrows-rotate'} /> {loading ? 'Cycling...' : 'Cycle Key'}
              </button>
            </div>
          </div>
        </div>

        {/* Credentials security card */}
        <div className="chartCard" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Credential Security</h3>
              <p className="cardSub">Authentication and authorization configurations</p>
            </div>
            <i className="fa-solid fa-shield-halved" style={{ color: 'var(--blue)', opacity: 0.8 }} />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              background: 'var(--bg3)',
              borderRadius: 'var(--r)',
              border: '1px solid var(--border)'
            }}
          >
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>Multi-Factor Authentication</div>
              <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>Requires Google Authenticator OTP</div>
            </div>
            <button className={`btn ${mfa ? 'primary' : ''}`} style={{ padding: '6px 12px' }} onClick={() => setMfa(!mfa)}>
              {mfa ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              background: 'var(--bg3)',
              borderRadius: 'var(--r)',
              border: '1px solid var(--border)'
            }}
          >
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>Biometric Lock (FaceID)</div>
              <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>Unlock dashboard with browser credentials</div>
            </div>
            <button className="btn" style={{ padding: '6px 12px' }}>
              Unsupported
            </button>
          </div>
        </div>

        {/* Security Health Index Gauge */}
        <div className="chartCard" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '12px' }}>
          <div className="cardHeader" style={{ width: '100%', justifyContent: 'space-between', marginBottom: '4px' }}>
            <div>
              <h3 className="cardTitle">Security Health Index</h3>
              <p className="cardSub">Real-time workspace security analysis</p>
            </div>
            <i className="fa-solid fa-gauge" style={{ color: mfa ? 'var(--accent)' : 'var(--amber)', opacity: 0.8 }} />
          </div>

          <div style={{ position: 'relative', width: '100px', height: '100px', margin: '4px 0', flexShrink: 0 }}>
            <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="transparent"
                stroke="var(--border)"
                strokeWidth="6"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="transparent"
                stroke={mfa ? 'var(--accent)' : 'var(--amber)'}
                strokeWidth="6"
                strokeDasharray="263.8"
                strokeDashoffset={263.8 - ((mfa ? 95 : 60) / 100) * 263.8}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.8s'
                }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{
                fontFamily: 'var(--font-head)',
                fontSize: '22px',
                fontWeight: 800,
                color: mfa ? 'var(--accent)' : 'var(--amber)',
                letterSpacing: '-1px'
              }}>
                {mfa ? '95%' : '60%'}
              </span>
              <span style={{
                fontSize: '8px',
                fontWeight: 600,
                color: 'var(--text3)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Score Index
              </span>
            </div>
          </div>

          <div className="aiInsightCard" style={{
            background: 'var(--bg3)',
            padding: '10px 12px',
            border: `1px dashed ${mfa ? 'var(--border)' : 'rgba(251,191,36,0.3)'}`,
            borderRadius: 'var(--r)',
            width: '100%',
            transition: 'border-color 0.5s'
          }}>
            <div style={{
              fontSize: '11px',
              fontWeight: 600,
              color: mfa ? 'var(--accent)' : 'var(--amber)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginBottom: '4px'
            }}>
              <i className={mfa ? "fa-solid fa-circle-check" : "fa-solid fa-triangle-exclamation"}></i>
              {mfa ? "Optimal Protection" : "MFA Required"}
            </div>
            <p className="cardSub" style={{ fontSize: '11px', color: 'var(--text2)', lineHeight: 1.4 }}>
              {mfa 
                ? "Excellent protection active. Vault key cycled."
                : "Your system's vulnerability rating has increased. Enable MFA."}
            </p>
          </div>
        </div>
      </div>

      {/* Access log table */}
      <div className="chartCard" style={{ marginTop: '20px' }}>
        <div className="cardHeader">
          <div>
            <h3 className="cardTitle">Active Workspaces Session Log</h3>
            <p className="cardSub">Security logging for current authentication cycles</p>
          </div>
        </div>

        <table className="invoiceTable">
          <thead>
            <tr>
              <th>Client Node</th>
              <th>IP Address</th>
              <th>Platform / Browser</th>
              <th>Login Time</th>
              <th>Security Token</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>MacBook Pro M3</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>192.168.1.182</td>
              <td>Chrome 125 · macOS Sonoma</td>
              <td>Today, 2:14 PM</td>
              <td><span className="badge paid">Active Node</span></td>
            </tr>
            <tr>
              <td>iPhone 15 Pro</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>172.56.29.91</td>
              <td>Safari · iOS 17.5</td>
              <td>Yesterday, 9:44 AM</td>
              <td><span className="badge pending">Expired</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
