import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Eye, EyeOff, Shield, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { analyzePassword, type PasswordAnalysis, getStrengthColor } from '@/utils/passwordAnalysis';
import { StrengthMeter } from './StrengthMeter';
import { SecurityTips } from './SecurityTips';
import { AchievementBadge } from './AchievementBadge';

export const PasswordAnalyzer: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [achievements, setAchievements] = useState<string[]>([]);

  useEffect(() => {
    if (password) {
      const result = analyzePassword(password);
      setAnalysis(result);
      
      // Check for achievements
      checkAchievements(result);
    } else {
      setAnalysis(null);
    }
  }, [password]);

  const checkAchievements = (analysis: PasswordAnalysis) => {
    const newAchievements = [];
    
    if (analysis.length >= 12) newAchievements.push('Length Master');
    if (analysis.hasUppercase && analysis.hasLowercase && analysis.hasNumbers && analysis.hasSymbols) {
      newAchievements.push('Character Diversity Expert');
    }
    if (analysis.score >= 3) newAchievements.push('Security Guardian');
    if (analysis.score === 4) newAchievements.push('Fortress Builder');
    
    setAchievements(prev => {
      const combined = [...new Set([...prev, ...newAchievements])];
      return combined;
    });
  };

  const getStrengthIcon = (score: number) => {
    if (score <= 1) return <AlertTriangle className="w-4 h-4" />;
    if (score <= 2) return <Shield className="w-4 h-4" />;
    return <CheckCircle2 className="w-4 h-4" />;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Shield className="w-8 h-8 text-primary animate-cyber-pulse" />
          <h1 className="text-4xl font-bold text-gradient">
            CyberShield Academy
          </h1>
        </div>
        <h2 className="text-xl text-muted-foreground">
          Password Strength Trainer
        </h2>
      </div>

      {/* Password Input */}
      <div className="surface-card interactive-card p-8 rounded-2xl">
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Password Analyzer</h3>
              <p className="text-sm text-muted-foreground">Test and improve your password security</p>
            </div>
          </div>
          
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter a password to analyze its strength..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-12 h-14 text-base bg-surface border-2 border-primary/20 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all rounded-xl"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-lg hover:bg-primary/10 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-5 h-5 text-primary" /> : <Eye className="w-5 h-5 text-primary" />}
            </Button>
          </div>
          
          {analysis && (
            <div className="animate-slide-up">
              <StrengthMeter analysis={analysis} />
            </div>
          )}
        </div>
      </div>

      {analysis && (
        <>
          {/* Analysis Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strength & Feedback */}
            <Card className="p-6 cyber-border bg-card/50 backdrop-blur-sm animate-slide-up">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  {getStrengthIcon(analysis.score)}
                  <h3 className="text-lg font-semibold">Strength Analysis</h3>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="secondary" 
                    className={`bg-${getStrengthColor(analysis.score)}/20 text-${getStrengthColor(analysis.score)} border-${getStrengthColor(analysis.score)}/30`}
                  >
                    {analysis.strengthLabel}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Score: {analysis.score}/4
                  </span>
                </div>

                {analysis.feedback.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground">Issues to Fix:</h4>
                    <ul className="space-y-1">
                      {analysis.feedback.map((item, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <span className="text-destructive mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Card>

            {/* Cracking Time */}
            <Card className="p-6 cyber-border bg-card/50 backdrop-blur-sm animate-slide-up">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold">Crack Time</h3>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-muted/30">
                  <div className="text-2xl font-bold text-primary mb-2">
                    {analysis.crackTime}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Time to crack with modern hardware
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  * Based on offline attacks using specialized hardware (10,000 guesses/second)
                </div>
              </div>
            </Card>
          </div>

          {/* Character Requirements */}
          <Card className="p-6 cyber-border bg-card/50 backdrop-blur-sm animate-slide-up">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Character Requirements</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${analysis.hasUppercase ? 'bg-cyber-success' : 'bg-muted'}`} />
                  <span className="text-sm">Uppercase (A-Z)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${analysis.hasLowercase ? 'bg-cyber-success' : 'bg-muted'}`} />
                  <span className="text-sm">Lowercase (a-z)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${analysis.hasNumbers ? 'bg-cyber-success' : 'bg-muted'}`} />
                  <span className="text-sm">Numbers (0-9)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${analysis.hasSymbols ? 'bg-cyber-success' : 'bg-muted'}`} />
                  <span className="text-sm">Symbols (!@#$)</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 pt-2 border-t border-border/30">
                <span className="text-sm font-medium">Length:</span>
                <Badge variant={analysis.length >= 12 ? 'default' : 'secondary'}>
                  {analysis.length} characters
                </Badge>
                {analysis.length >= 12 && (
                  <CheckCircle2 className="w-4 h-4 text-cyber-success" />
                )}
              </div>
            </div>
          </Card>

          {/* Achievements */}
          {achievements.length > 0 && (
            <AchievementBadge achievements={achievements} />
          )}

          {/* Security Tips */}
          <SecurityTips />
        </>
      )}
    </div>
  );
};