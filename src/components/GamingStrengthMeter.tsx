import React from 'react';
import { Progress } from '@/components/ui/progress';
import { type PasswordAnalysis } from '@/utils/passwordAnalysis';

interface GamingStrengthMeterProps {
  analysis: PasswordAnalysis;
}

export const GamingStrengthMeter: React.FC<GamingStrengthMeterProps> = ({ analysis }) => {
  const percentage = ((analysis.score + 1) / 5) * 100;
  
  const getStrengthColor = (score: number) => {
    switch (score) {
      case 0: return 'from-red-500 to-red-600';
      case 1: return 'from-red-400 to-orange-500';
      case 2: return 'from-yellow-500 to-orange-400';
      case 3: return 'from-green-400 to-cyan-400';
      case 4: return 'from-cyan-400 to-blue-500';
      default: return 'from-red-500 to-red-600';
    }
  };

  const getStrengthLabel = (score: number) => {
    const labels = [
      { text: 'SYSTEM BREACH IMMINENT', color: 'text-red-400', emoji: '💀' },
      { text: 'WEAK DEFENSES DETECTED', color: 'text-red-300', emoji: '⚠️' },
      { text: 'MODERATE PROTECTION', color: 'text-yellow-300', emoji: '🛡️' },
      { text: 'STRONG SECURITY ACTIVE', color: 'text-green-300', emoji: '⚡' },
      { text: 'FORTRESS MODE ENGAGED', color: 'text-cyan-300', emoji: '👑' }
    ];
    return labels[score] || labels[0];
  };

  const strengthInfo = getStrengthLabel(analysis.score);
  const colorClass = getStrengthColor(analysis.score);

  return (
    <div className="space-y-4 p-6 rounded-lg bg-gradient-to-r from-background/50 to-muted/20 border border-neon-cyan/20">
      <div className="flex justify-between items-center">
        <span className="text-sm font-mono text-muted-foreground">PASSWORD STRENGTH ANALYSIS</span>
        <span className={`text-sm font-bold ${strengthInfo.color} flex items-center gap-2`}>
          <span>{strengthInfo.emoji}</span>
          {strengthInfo.text}
        </span>
      </div>
      
      <div className="relative">
        {/* Background segments */}
        <div className="flex h-4 bg-muted/20 rounded-full overflow-hidden border border-neon-cyan/20">
          {[0, 1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="flex-1 border-r border-background last:border-r-0"
            />
          ))}
        </div>
        
        {/* Progress bar with glow effect */}
        <div className="absolute inset-0 flex rounded-full overflow-hidden">
          <div
            className={`bg-gradient-to-r ${colorClass} transition-all duration-700 ease-out relative overflow-hidden`}
            style={{ width: `${percentage}%` }}
          >
            {analysis.score >= 3 && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
            )}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between text-xs text-muted-foreground font-mono">
        <span>VULNERABLE</span>
        <span className="text-neon-cyan">SECURE</span>
      </div>
      
      {/* Score indicator */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/20 border border-neon-cyan/20">
          <span className="text-xs text-muted-foreground font-mono">SECURITY RATING:</span>
          <span className={`text-lg font-bold ${strengthInfo.color}`}>
            {analysis.score}/4
          </span>
        </div>
      </div>
    </div>
  );
};