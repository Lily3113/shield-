import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Zap, Target, Star, Flame } from 'lucide-react';
import { useGame } from '@/contexts/GameContext';

export const GameHUD: React.FC = () => {
  const { stats, isLevelingUp } = useGame();

  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;
  
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'bronze': return 'text-xp-bronze border-xp-bronze bg-xp-bronze/10';
      case 'silver': return 'text-xp-silver border-xp-silver bg-xp-silver/10';
      case 'gold': return 'text-xp-gold border-xp-gold bg-xp-gold/10';
      case 'platinum': return 'text-xp-platinum border-xp-platinum bg-xp-platinum/10';
      case 'diamond': return 'text-xp-diamond border-xp-diamond bg-xp-diamond/10';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {/* Level & XP */}
      <Card className={`gaming-card p-4 ${isLevelingUp ? 'level-up-effect' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-white font-bold text-xl shadow-lg">
            {stats.level}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium text-level">LEVEL {stats.level}</span>
              {isLevelingUp && (
                <Badge className="animate-glow-pulse bg-neon-yellow/20 text-neon-yellow border-neon-yellow">
                  LEVEL UP!
                </Badge>
              )}
            </div>
            <div className="space-y-1">
              <Progress 
                value={xpPercentage} 
                className="h-2"
              />
              <div className="text-xs text-muted-foreground">
                {stats.xp} / {stats.xpToNextLevel} XP
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Current Streak */}
      <Card className="gaming-card p-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            stats.currentStreak >= 5 ? 'bg-neon-orange animate-glow-pulse' : 'bg-muted/20'
          }`}>
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Streak</div>
            <div className="text-xl font-bold text-neon-orange">
              {stats.currentStreak}
            </div>
            {stats.multiplier > 1 && (
              <div className="text-xs text-neon-yellow">
                {stats.multiplier.toFixed(1)}x XP
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Total Stats */}
      <Card className="gaming-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-neon-cyan/20 flex items-center justify-center">
            <Target className="w-6 h-6 text-neon-cyan" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Tested</div>
            <div className="text-xl font-bold">
              {stats.passwordsTested}
            </div>
            <div className="text-xs text-neon-green">
              {stats.strongPasswordsCreated} strong
            </div>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card className="gaming-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-xp-gold/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-xp-gold" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Achievements</div>
            <div className="text-xl font-bold">
              {stats.achievements.length}
            </div>
            <div className="text-xs text-muted-foreground">
              Max streak: {stats.maxStreak}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};