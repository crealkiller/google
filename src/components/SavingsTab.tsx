import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(...registerables);

interface Envelope {
  id: string;
  name: string;
  target: number;
  current: number;
  colorHex: string;
  iconClass: string;
}

export const SavingsTab: React.FC = () => {
  const { theme } = useFinance();
  const [contribution, setContribution] = useState(300); // monthly contribution slider

  // Base assets values
  const envelopes: Envelope[] = [
    {
      id: 'env-1',
      name: 'Emergency Fund',
      target: 10000,
      current: 8200,
      colorHex: '#60a5fa',
      iconClass: 'fa-solid fa-shield-halved'
    },
    {
      id: 'env-2',
      name: 'Travel Fund',
      target: 5000,
      current: 2400,
      colorHex: '#a78bfa',
      iconClass: 'fa-solid fa-plane'
    },
    {
      id: 'env-3',
      name: 'Down Payment',
      target: 50000,
      current: 31000,
      colorHex: '#6ee7b7',
      iconClass: 'fa-solid fa-house-chimney'
    }
  ];

  // Dynamic calculations for Emergency Fund velocity
  const emergencyGoal = envelopes[0];
  const remainingTarget = emergencyGoal.target - emergencyGoal.current; // $1,800

  const velocityForecast = useMemo(() => {
    const months = Math.ceil(remainingTarget / contribution);
    
    // Project exact calendar date from dashboard baseline (May 2026)
    const baseDate = new Date('2026-05-22');
    baseDate.setMonth(baseDate.getMonth() + months);
    
    const formattedDate = baseDate.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });

    return {
      months,
      targetDate: formattedDate
    };
  }, [contribution, remainingTarget]);

  const chartData = useMemo(() => {
    const labels = [
      'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sep 26', 'Oct 26', 
      'Nov 26', 'Dec 26', 'Jan 27', 'Feb 27', 'Mar 27', 'Apr 27', 'May 27'
    ];
    
    const p = 8200; // starting principal
    const c = contribution;
    const r = 0.045; // 4.5% APY
    const i = r / 12;

    const linearData: number[] = [];
    const compoundData: number[] = [];

    for (let t = 0; t <= 12; t++) {
      // Linear: P + C * t
      const linear = p + c * t;
      linearData.push(Math.round(linear));

      // Compound: P * (1+i)^t + C * ((1+i)^t - 1) / i (for t=0, it's just P)
      let compound = p;
      if (t > 0) {
        compound = p * Math.pow(1 + i, t) + c * ((Math.pow(1 + i, t) - 1) / i);
      }
      compoundData.push(Math.round(compound));
    }

    return {
      labels,
      datasets: [
        {
          label: 'Compound HYS (4.5% APY)',
          data: compoundData,
          borderColor: '#6ee7b7',
          backgroundColor: 'rgba(110, 231, 183, 0.08)',
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: '#6ee7b7',
          fill: true,
          tension: 0.35
        },
        {
          label: 'Linear Cash Stash',
          data: linearData,
          borderColor: '#60a5fa',
          borderDash: [5, 5],
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          pointRadius: 2,
          pointBackgroundColor: '#60a5fa',
          fill: false,
          tension: 0.1
        }
      ]
    };
  }, [contribution]);

  return (
    <div>
      {/* KPI Stats Grid */}
      <div className="kpiGrid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="kpiCard green">
          <i className="fa-solid fa-vault kpiIcon" />
          <div className="kpiLabel">Total Vault Savings</div>
          <div className="kpiValue">$41,600</div>
          <span className="kpiDelta up">Across 3 separate envelopes</span>
        </div>
        <div className="kpiCard blue">
          <i className="fa-solid fa-arrow-trend-up kpiIcon" />
          <div className="kpiLabel">Savings Progress</div>
          <div className="kpiValue">64%</div>
          <span className="kpiDelta up">Combined milestone completion</span>
        </div>
        <div className="kpiCard purple">
          <i className="fa-solid fa-chart-line kpiIcon" />
          <div className="kpiLabel">Est. Yearly Yield</div>
          <div className="kpiValue">$1,872/yr</div>
          <span className="kpiDelta up">4.5% High-Yield APY average</span>
        </div>
      </div>

      <div className="chartRow" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
        {/* Envelopes list */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Active Envelopes</h3>
              <p className="cardSub">Digital envelope system cash reserves</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {envelopes.map(env => {
              const percent = Math.min(100, (env.current / env.target) * 100);
              return (
                <div key={env.id} className="budgetItem">
                  <div className="budgetRow" style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        className="txIcon"
                        style={{
                          background: 'var(--bg3)',
                          color: env.colorHex,
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          fontSize: '14px'
                        }}
                      >
                        <i className={env.iconClass} />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: '13.5px', color: 'var(--text)' }}>
                        {env.name}
                      </span>
                    </div>
                    <span className="budgetNums" style={{ fontSize: '12px' }}>
                      ${env.current.toLocaleString()} / ${env.target.toLocaleString()} ({percent.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="budgetTrack" style={{ height: '8px' }}>
                    <div
                      className="budgetFill"
                      style={{
                        width: `${percent}%`,
                        background: env.colorHex,
                        height: '100%'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Velocity Simulator */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Goal Completion Forecast</h3>
              <p className="cardSub">Simulate allocation velocity on Emergency Fund</p>
            </div>
          </div>

          <div className="aiInsightCard" style={{ background: 'var(--bg3)', marginBottom: '18px' }}>
            <h4
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: '13px',
                color: 'var(--accent)',
                marginBottom: '6px'
              }}
            >
              Emergency Fund Milestones
            </h4>
            <p className="aiInsightText" style={{ fontSize: '12px' }}>
              Target Balance: <strong>$10,000</strong> · Current: <strong>$8,200</strong>
            </p>
            <p className="aiInsightText" style={{ fontSize: '12px', marginTop: '2px' }}>
              Remaining to fund: <strong>${remainingTarget.toLocaleString()}</strong>
            </p>
          </div>

          <div className="formGroup">
            <div className="budgetRow">
              <span className="formLabel">Monthly Contribution</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontWeight: 600 }}>
                ${contribution}/mo
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              className="slider"
              value={contribution}
              onChange={e => setContribution(parseInt(e.target.value))}
              title="Adjust monthly contribution"
            />
          </div>

          <div
            className="aiInsightCard"
            style={{
              border: '1px dashed rgba(96,165,250,0.3)',
              background: 'rgba(96,165,250,0.02)',
              marginTop: '16px',
              animation: 'fadeIn 0.3s ease'
            }}
          >
            <div
              className="aiBadge info"
              style={{ background: 'var(--blue-dim)', color: 'var(--blue)', marginBottom: '6px' }}
            >
              <i className="fa-solid fa-clock" /> Simulated Velocity
            </div>
            <p className="aiInsightText" style={{ fontSize: '13.5px' }}>
              At a rate of <strong style={{ color: 'var(--blue)' }}>${contribution}/mo</strong>, you will reach your safety net target in exactly <strong style={{ color: 'var(--blue)' }}>{velocityForecast.months} months</strong>.
            </p>
            <p
              className="aiInsightText"
              style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '6px', fontWeight: 500 }}
            >
              Projected Completion: {velocityForecast.targetDate}
            </p>
          </div>
        </div>
      </div>

      {/* 12-Month Compound Velocity Forecast Chart */}
      <div className="chartCard" style={{ marginTop: '20px' }}>
        <div className="cardHeader">
          <div>
            <h3 className="cardTitle">12-Month Compound Velocity Forecast</h3>
            <p className="cardSub">Visualizing Linear Stash vs. 4.5% APY High-Yield compounding returns</p>
          </div>
          <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>
            Interest compounded monthly
          </div>
        </div>
        <div style={{ position: 'relative', height: '240px' }}>
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: true,
                  position: 'top',
                  labels: {
                    color: theme === 'dark' ? '#9090a8' : '#475569',
                    font: { family: 'var(--font-body)', size: 11 }
                  }
                },
                tooltip: {
                  backgroundColor: theme === 'dark' ? '#1e1e27' : '#ffffff',
                  borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  borderWidth: 1,
                  titleColor: theme === 'dark' ? '#f0f0f8' : '#0f172a',
                  bodyColor: theme === 'dark' ? '#9090a8' : '#475569',
                  padding: 10,
                  callbacks: {
                    label: (ctx) => ` ${ctx.dataset.label}: $${Math.round(ctx.parsed.y ?? 0).toLocaleString()}`
                  }
                }
              },
              scales: {
                x: {
                  grid: { color: theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)' },
                  ticks: { color: theme === 'dark' ? '#5a5a70' : '#475569', font: { size: 10 } }
                },
                y: {
                  grid: { color: theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)' },
                  ticks: {
                    color: theme === 'dark' ? '#5a5a70' : '#475569',
                    font: { size: 10 },
                    callback: (v) => '$' + Number(v).toLocaleString()
                  }
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};
