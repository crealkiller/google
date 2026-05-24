import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { KPICard } from './Shared/KPICard';
import { Heatmap } from './Shared/Heatmap';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(...registerables);

export const DashboardTab: React.FC = () => {
  const { transactions, budgets, deleteTransaction, theme } = useFinance();
  const [timeframe, setTimeframe] = useState<'3M' | '6M' | '12M'>('12M');

  // 1. Dynamic Calculations for KPIs
  const kpiData = useMemo(() => {
    const baseNetWorth = 269870.00; // Base net worth before transactions
    const totalDiff = transactions.reduce((sum, t) => sum + t.amount, 0);
    const netWorth = baseNetWorth + totalDiff;

    // Filter current month (May 2026) transactions
    const currentMonthTxs = transactions.filter(t => t.transactionDate.startsWith('2026-05'));
    
    const monthlyIncome = currentMonthTxs
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyExpenses = currentMonthTxs
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const savingsRate = monthlyIncome > 0 
      ? ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100 
      : 0;

    return {
      netWorth: Math.round(netWorth),
      monthlyIncome: Math.round(monthlyIncome),
      monthlyExpenses: Math.round(monthlyExpenses),
      savingsRate: Math.round(savingsRate * 10) / 10
    };
  }, [transactions]);

  // 2. Chart Ingestion Logic
  const cashFlowChartData = useMemo(() => {
    const allMonths = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const sliceCount = timeframe === '3M' ? 3 : timeframe === '6M' ? 6 : 12;
    const activeMonths = allMonths.slice(-sliceCount);

    // Initial starting cash flow data matching May 2026 reports
    const incomeData = [11200, 12400, 11800, 13200, 12900, 14100, 15200, 13800, 14200, 13500, 14600, kpiData.monthlyIncome || 14850];
    const expenseData = [5800, 6100, 5600, 6800, 6200, 7100, 8200, 5900, 6100, 5700, 5800, kpiData.monthlyExpenses || 6430];
    
    const slicedIncome = incomeData.slice(-sliceCount);
    const slicedExpenses = expenseData.slice(-sliceCount);
    const slicedSavings = slicedIncome.map((inc, i) => inc - slicedExpenses[i]);

    return {
      labels: activeMonths,
      datasets: [
        {
          label: 'Income',
          data: slicedIncome,
          backgroundColor: 'rgba(110,231,183,0.2)',
          borderColor: '#6ee7b7',
          borderWidth: 1.5,
          borderRadius: 4,
          order: 2
        },
        {
          label: 'Expenses',
          data: slicedExpenses,
          backgroundColor: 'rgba(248,113,113,0.15)',
          borderColor: '#f87171',
          borderWidth: 1.5,
          borderRadius: 4,
          order: 3
        },
        {
          label: 'Net Savings',
          data: slicedSavings,
          type: 'line' as const,
          borderColor: '#60a5fa',
          backgroundColor: 'rgba(96,165,250,0.06)',
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: '#60a5fa',
          fill: true,
          tension: 0.4,
          order: 1
        }
      ]
    };
  }, [timeframe, kpiData]);

  // Doughnut Chart Data (Category Breakdown for current month)
  const donutChartData = useMemo(() => {
    const currentMonthExpenses = transactions.filter(t => t.transactionDate.startsWith('2026-05') && t.amount < 0);
    
    const categories = ['Housing', 'Food & Dining', 'Transport', 'Health & Wellness', 'Entertainment'];
    const categoryTotals = categories.map(cat => {
      return currentMonthExpenses
        .filter(t => t.category === cat)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    });

    // Capture everything else into "Other"
    const standardSum = categoryTotals.reduce((s, v) => s + v, 0);
    const totalExpenses = currentMonthExpenses.reduce((s, t) => s + Math.abs(t.amount), 0);
    const otherSum = Math.max(0, totalExpenses - standardSum);

    const labels = [...categories, 'Other'];
    const data = [...categoryTotals, otherSum];

    return {
      labels,
      datasets: [{
        data,
        backgroundColor: ['#6ee7b7', '#60a5fa', '#f87171', '#fbbf24', '#a78bfa', '#5a5a70'],
        borderColor: theme === 'dark' ? '#111118' : '#ffffff',
        borderWidth: 3,
        hoverOffset: 4
      }]
    };
  }, [transactions]);

  const totalDoughnutSpent = useMemo(() => {
    return transactions
      .filter(t => t.transactionDate.startsWith('2026-05') && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  }, [transactions]);

  // Category Icon Mapping helper
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Housing': return { icon: 'fa-solid fa-house', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' };
      case 'Food & Dining': return { icon: 'fa-solid fa-utensils', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' };
      case 'Transport': return { icon: 'fa-solid fa-gas-pump', color: '#f87171', bg: 'rgba(248,113,113,0.1)' };
      case 'Health & Wellness': return { icon: 'fa-solid fa-heart-pulse', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' };
      case 'Entertainment': return { icon: 'fa-solid fa-clapperboard', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' };
      case 'Income': return { icon: 'fa-solid fa-briefcase', color: '#6ee7b7', bg: 'rgba(110,231,183,0.12)' };
      case 'Investment': return { icon: 'fa-solid fa-chart-line', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' };
      default: return { icon: 'fa-solid fa-tag', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' };
    }
  };

  return (
    <div>
      {/* KPI Cards Strip */}
      <div className="kpiGrid">
        <KPICard
          title="Net Worth"
          value={`$${kpiData.netWorth.toLocaleString()}`}
          deltaText="+8.4% vs last mo"
          isUp={true}
          color="green"
          iconClass="fa-solid fa-sack-dollar"
        />
        <KPICard
          title="Monthly Income"
          value={`$${kpiData.monthlyIncome.toLocaleString()}`}
          deltaText="+$1,200 vs avg"
          isUp={true}
          color="blue"
          iconClass="fa-solid fa-arrow-down"
        />
        <KPICard
          title="Total Expenses"
          value={`$${kpiData.monthlyExpenses.toLocaleString()}`}
          deltaText="+12% vs last mo"
          isUp={false}
          color="red"
          iconClass="fa-solid fa-arrow-up"
        />
        <KPICard
          title="Savings Rate"
          value={`${kpiData.savingsRate}%`}
          deltaText="+4.2% vs target"
          isUp={true}
          color="purple"
          iconClass="fa-solid fa-piggy-bank"
        />
      </div>

      {/* Charts Row */}
      <div className="chartRow">
        {/* Cash Flow Line/Bar Chart */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Cash Flow</h3>
              <p className="cardSub">Income vs Expenses vs Net Savings</p>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['3M', '6M', '12M'] as const).map(tf => (
                <button
                  key={tf}
                  className={`chip ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', height: '220px' }}>
            <Bar
              data={cashFlowChartData as any}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                  duration: 1000,
                  easing: 'easeOutQuart'
                },
                plugins: {
                  legend: { display: false },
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
                    ticks: { color: theme === 'dark' ? '#5a5a70' : '#475569', font: { size: 11 } }
                  },
                  y: {
                    grid: { color: theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)' },
                    ticks: {
                      color: theme === 'dark' ? '#5a5a70' : '#475569',
                      font: { size: 11 },
                      callback: (v) => '$' + (Number(v) / 1000).toFixed(0) + 'k'
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Category breakdown Doughnut Chart */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Spending by Category</h3>
              <p className="cardSub">May 2026 breakdown</p>
            </div>
          </div>
          <div className="donutWrap">
            <div className="donutCanvas">
              <Doughnut
                data={donutChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '72%',
                  animation: {
                    duration: 1200,
                    animateRotate: true,
                    animateScale: true,
                    easing: 'easeOutBack'
                  },
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: theme === 'dark' ? '#1e1e27' : '#ffffff',
                      borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                      borderWidth: 1,
                      titleColor: theme === 'dark' ? '#f0f0f8' : '#0f172a',
                      bodyColor: theme === 'dark' ? '#9090a8' : '#475569',
                      callbacks: {
                        label: (ctx) => ` $${Math.round(ctx.parsed as number).toLocaleString()}`
                      }
                    }
                  }
                }}
              />
              <div className="donutCenter">
                <span className="donutCenterVal">${(totalDoughnutSpent / 1000).toFixed(1)}k</span>
                <span className="donutCenterLabel">total</span>
              </div>
            </div>
            <div className="donutLegend">
              {donutChartData.labels.map((label, idx) => {
                const color = donutChartData.datasets[0].backgroundColor[idx];
                const value = donutChartData.datasets[0].data[idx];
                return (
                  <div key={label} className="donutItem">
                    <div className="donutDot" style={{ background: color }} />
                    <span className="donutItemLabel">{label}</span>
                    <span className="donutItemVal">${Math.round(value).toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* AI Rotating Banners */}
      <div className="aiRow">
        <div className="aiInsightCard">
          <div className="aiBadge warn"><i className="fa-solid fa-triangle-exclamation"></i> Alert</div>
          <p className="aiInsightText">Dining & food spend is trending</p>
          <div className="aiInsightNumber" style={{ color: 'var(--amber)' }}>+38%</div>
          <p className="aiInsightText" style={{ fontSize: '12px' }}>above your 3-month average. Adjust budget or explore meal prep options.</p>
        </div>
        <div className="aiInsightCard">
          <div className="aiBadge success"><i className="fa-solid fa-check"></i> On Track</div>
          <p className="aiInsightText">Emergency fund goal</p>
          <div className="aiInsightNumber" style={{ color: 'var(--accent)' }}>82%</div>
          <p className="aiInsightText" style={{ fontSize: '12px' }}>funded · $1,800 remaining to reach your 6-month safety target.</p>
        </div>
        <div className="aiInsightCard">
          <div className="aiBadge info"><i className="fa-solid fa-lightbulb"></i> Opportunity</div>
          <p className="aiInsightText">Detected 4 idle subscriptions</p>
          <div className="aiInsightNumber" style={{ color: 'var(--blue)' }}>$92/mo</div>
          <p className="aiInsightText" style={{ fontSize: '12px' }}>could be cancelled without impact to daily routine, per AI analysis.</p>
        </div>
      </div>

      {/* Bottom Layout Row */}
      <div className="bottomRow">
        {/* Recent Transactions Feed */}
        <div className="chartCard" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Recent Transactions</h3>
              <p className="cardSub">Real-time ledger feed</p>
            </div>
          </div>
          <div className="txList">
            {transactions.slice(0, 6).map(tx => {
              const meta = getCategoryIcon(tx.category);
              const isCredit = tx.amount > 0;
              return (
                <div key={tx.id} className="txItem">
                  <div className="txIcon" style={{ background: meta.bg, color: meta.color }}>
                    <i className={meta.icon}></i>
                  </div>
                  <div className="txInfo">
                    <div className="txName">{tx.merchantName}</div>
                    <div className="txMeta">{tx.category} · {tx.transactionDate}</div>
                  </div>
                  <div className={`txAmount ${isCredit ? 'credit' : 'debit'}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>{isCredit ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}</span>
                    <button
                      onClick={() => deleteTransaction(tx.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: '4px' }}
                      title="Delete transaction"
                    >
                      <i className="fa-solid fa-trash" style={{ fontSize: '11px' }} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Budget Tracker */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Budget Tracker</h3>
              <p className="cardSub">Dynamic limits utilization</p>
            </div>
          </div>
          <div className="budgetList">
            {budgets.map(budget => {
              const percent = Math.min(100, (budget.spentAmount / budget.limitAmount) * 100);
              const isOver = budget.spentAmount > budget.limitAmount;
              return (
                <div key={budget.id} className="budgetItem">
                  <div className="budgetRow">
                    <span className="budgetName">{budget.category}</span>
                    <span className="budgetNums">
                      ${budget.spentAmount.toLocaleString()} / ${budget.limitAmount.toLocaleString()}
                      {isOver && <span style={{ color: 'var(--red)', marginLeft: '4px' }}>⚠</span>}
                    </span>
                  </div>
                  <div className="budgetTrack">
                    <div
                      className="budgetFill"
                      style={{
                        width: `${percent}%`,
                        background: isOver ? 'var(--red)' : budget.colorHex
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Spend Heatmap */}
        <div className="chartCard">
          <div className="cardHeader">
            <div>
              <h3 className="cardTitle">Daily Spend Heatmap</h3>
              <p className="cardSub">Past 6 weeks spending levels</p>
            </div>
          </div>
          <div className="hmLabels">
            <div className="hmLabel">S</div>
            <div className="hmLabel">M</div>
            <div className="hmLabel">T</div>
            <div className="hmLabel">W</div>
            <div className="hmLabel">T</div>
            <div className="hmLabel">F</div>
            <div className="hmLabel">S</div>
          </div>
          <Heatmap />
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text3)' }}>Low</span>
            <div style={{ display: 'flex', gap: '3px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: '#1e1e27' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(110,231,183,0.2)' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(110,231,183,0.5)' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: '#6ee7b7' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: '#f87171' }}></div>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--text3)' }}>High</span>
          </div>
        </div>
      </div>
    </div>
  );
};
