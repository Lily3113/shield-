import React from 'react';
import { type PasswordAnalysis, getStrengthColor } from '@/utils/passwordAnalysis';

interface StrengthMeterProps {
  analysis: PasswordAnalysis;
}

export const StrengthMeter: React.FC<StrengthMeterProps> = ({ analysis }) => {
  const percentage = ((analysis.score + 1) / 5) * 100;
  const colorClass = getStrengthColor(analysis.score);
  
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Password Strength</span>
        <span className={`text-sm font-semibold text-${colorClass}`}>
          {analysis.strengthLabel}
        </span>
      </div>
      
      <div className="relative h-3 bg-muted/30 rounded-full overflow-hidden">
        {/* Background segments */}
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="flex-1 border-r border-background last:border-r-0"
            />
          ))}
        </div>
        
        {/* Progress bar */}
        <div
          className={`absolute left-0 top-0 h-full bg-${colorClass} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        >
          {analysis.score >= 3 && (
            <div className={`absolute inset-0 bg-${colorClass} animate-glow-pulse`} />
          )}
        </div>
      </div>
      
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Weak</span>
        <span>Strong</span>
      </div>
    </div>
  );
};