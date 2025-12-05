import React from 'react';
import { TooltipProps } from 'recharts';

const CustomTooltip: React.FC<TooltipProps<any, any>> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip p-2 bg-dark-200 border rounded shadow-lg">
        <p className="label text-lg font-semibold">{label}</p>
        {payload.map((entry:any, index:any) => (
          <p key={`item-${index}`} className="value text-base">
            <span style={{ color: entry.color }}>{entry.name} : </span>
            {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
