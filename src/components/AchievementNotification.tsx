import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Trophy, Star } from 'lucide-react';
import { type Achievement } from '@/contexts/GameContext';

interface AchievementNotificationProps {
  achievements: Achievement[];
  onClose: () => void;
}

export const AchievementNotification: React.FC<AchievementNotificationProps> = ({
  achievements,
  onClose
}) => {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (achievements.length > 0) {
      setVisible(true);
      setCurrentIndex(0);
    }
  }, [achievements]);

  useEffect(() => {
    if (visible && achievements.length > 0) {
      const timer = setTimeout(() => {
        if (currentIndex < achievements.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setVisible(false);
          setTimeout(onClose, 300);
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, currentIndex, achievements.length, onClose]);

  if (!visible || achievements.length === 0) return null;

  const achievement = achievements[currentIndex];
  
  const getRarityConfig = (rarity: string) => {
    switch (rarity) {
      case 'bronze':
        return {
          gradient: 'from-amber-600 to-yellow-700',
          glow: 'shadow-amber-500/50',
          border: 'border-amber-500/50'
        };
      case 'silver':
        return {
          gradient: 'from-slate-400 to-slate-600',
          glow: 'shadow-slate-500/50',
          border: 'border-slate-500/50'
        };
      case 'gold':
        return {
          gradient: 'from-yellow-400 to-yellow-600',
          glow: 'shadow-yellow-500/50',
          border: 'border-yellow-500/50'
        };
      case 'platinum':
        return {
          gradient: 'from-blue-400 to-purple-500',
          glow: 'shadow-blue-500/50',
          border: 'border-blue-500/50'
        };
      case 'diamond':
        return {
          gradient: 'from-cyan-400 to-blue-600',
          glow: 'shadow-cyan-500/50',
          border: 'border-cyan-500/50'
        };
      default:
        return {
          gradient: 'from-gray-400 to-gray-600',
          glow: 'shadow-gray-500/50',
          border: 'border-gray-500/50'
        };
    }
  };

  const config = getRarityConfig(achievement.rarity);

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm">
      <Card className={`gaming-card p-6 ${config.border} ${config.glow} animate-slide-up achievement-glow`}>
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute -top-2 -right-2 h-6 w-6 p-0 hover:bg-destructive/20"
            onClick={() => {
              setVisible(false);
              setTimeout(onClose, 300);
            }}
          >
            <X className="w-3 h-3" />
          </Button>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white text-2xl shadow-lg`}>
                {achievement.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-yellow-400 font-mono uppercase">
                    Achievement Unlocked!
                  </span>
                </div>
                <Badge className={`bg-gradient-to-r ${config.gradient} text-white border-0 mt-1 text-xs`}>
                  {achievement.rarity.toUpperCase()}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-primary">
                {achievement.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {achievement.description}
              </p>
            </div>
            
            {achievements.length > 1 && (
              <div className="flex justify-center space-x-1">
                {achievements.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};