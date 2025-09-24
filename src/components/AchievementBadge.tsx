import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Award, Shield, Target } from 'lucide-react';

interface AchievementBadgeProps {
  achievements: string[];
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievements }) => {
  const getAchievementIcon = (achievement: string) => {
    switch (achievement) {
      case 'Length Master':
        return <Target className="w-4 h-4" />;
      case 'Character Diversity Expert':
        return <Award className="w-4 h-4" />;
      case 'Security Guardian':
        return <Shield className="w-4 h-4" />;
      case 'Fortress Builder':
        return <Trophy className="w-4 h-4" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  const getAchievementDescription = (achievement: string) => {
    switch (achievement) {
      case 'Length Master':
        return 'Created a password with 12+ characters';
      case 'Character Diversity Expert':
        return 'Used all character types (A-z, 0-9, symbols)';
      case 'Security Guardian':
        return 'Created a good strength password';
      case 'Fortress Builder':
        return 'Created a maximum strength password';
      default:
        return 'Achievement unlocked!';
    }
  };

  return (
    <Card className="p-6 cyber-border bg-card/50 backdrop-blur-sm animate-slide-up">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary animate-cyber-pulse" />
          <h3 className="text-lg font-semibold">Achievements Unlocked</h3>
          <Badge variant="secondary" className="ml-auto">
            {achievements.length}
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/30 animate-glow-pulse"
            >
              <div className="text-primary">
                {getAchievementIcon(achievement)}
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm text-primary">
                  {achievement}
                </div>
                <div className="text-xs text-muted-foreground">
                  {getAchievementDescription(achievement)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {achievements.length >= 4 && (
          <div className="text-center p-4 rounded-lg bg-cyber-success/20 border border-cyber-success/30">
            <div className="text-cyber-success font-bold text-lg">
              🎉 Password Security Master!
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              You've unlocked all achievements! You're ready to protect your digital life.
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};