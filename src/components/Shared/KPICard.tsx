import React from 'react';

interface KPICardProps {
  title: string;
  value: string;
  deltaText: string;
  isUp: boolean;
  color: 'green' | 'blue' | 'red' | 'purple';
  iconClass: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  deltaText,
  isUp,
  color,
  iconClass
}) => {
  return (
    <div className={`kpiCard ${color}`}>
      <i className={`${iconClass} kpiIcon`}></i>
      <div className="kpiLabel">{title}</div>
      <div className="kpiValue">{value}</div>
      <span className={`kpiDelta ${isUp ? 'up' : 'down'}`}>
        <i className={`fa-solid ${isUp ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`}></i> {deltaText}
      </span>
    </div>
  );
};
