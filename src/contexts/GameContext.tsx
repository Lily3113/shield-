import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface GameStats {
  level: number;
  xp: number;
  totalXp: number;
  xpToNextLevel: number;
  currentStreak: number;
  maxStreak: number;
  passwordsTested: number;
  strongPasswordsCreated: number;
  achievements: Achievement[];
  multiplier: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  unlockedAt?: Date;
  isNew?: boolean;
}

interface GameContextType {
  stats: GameStats;
  addXP: (amount: number, reason?: string) => void;
  unlockAchievement: (achievementId: string) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  testPassword: (score: number) => void;
  isLevelingUp: boolean;
  newAchievements: Achievement[];
  clearNewAchievements: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const LEVEL_XP_BASE = 100;
const XP_MULTIPLIER = 1.5;

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_test', name: 'First Steps', description: 'Test your first password', icon: '🔍', rarity: 'bronze' },
  { id: 'password_novice', name: 'Password Novice', description: 'Test 5 passwords', icon: '🎯', rarity: 'bronze' },
  { id: 'security_aware', name: 'Security Aware', description: 'Create your first strong password', icon: '🛡️', rarity: 'silver' },
  { id: 'length_master', name: 'Length Master', description: 'Create a password with 12+ characters', icon: '📏', rarity: 'silver' },
  { id: 'diversity_expert', name: 'Diversity Expert', description: 'Use all character types', icon: '🎨', rarity: 'gold' },
  { id: 'fortress_builder', name: 'Fortress Builder', description: 'Create a maximum strength password', icon: '🏰', rarity: 'gold' },
  { id: 'streak_5', name: 'On Fire!', description: 'Create 5 strong passwords in a row', icon: '🔥', rarity: 'silver' },
  { id: 'streak_10', name: 'Unstoppable!', description: '10 password streak!', icon: '⚡', rarity: 'gold' },
  { id: 'level_5', name: 'Security Specialist', description: 'Reach level 5', icon: '👨‍💻', rarity: 'gold' },
  { id: 'level_10', name: 'Cyber Guardian', description: 'Reach level 10', icon: '🦾', rarity: 'platinum' },
  { id: 'perfectionist', name: 'Perfectionist', description: 'Create 10 maximum strength passwords', icon: '💎', rarity: 'diamond' },
];

const calculateXPForLevel = (level: number): number => {
  return Math.floor(LEVEL_XP_BASE * Math.pow(XP_MULTIPLIER, level - 1));
};

const calculateTotalXPForLevel = (level: number): number => {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += calculateXPForLevel(i);
  }
  return total;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<GameStats>(() => {
    const saved = localStorage.getItem('cybershield_game_stats');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        achievements: parsed.achievements?.map((a: any) => ({
          ...a,
          unlockedAt: a.unlockedAt ? new Date(a.unlockedAt) : undefined
        })) || []
      };
    }
    return {
      level: 1,
      xp: 0,
      totalXp: 0,
      xpToNextLevel: calculateXPForLevel(1),
      currentStreak: 0,
      maxStreak: 0,
      passwordsTested: 0,
      strongPasswordsCreated: 0,
      achievements: [],
      multiplier: 1
    };
  });

  const [isLevelingUp, setIsLevelingUp] = useState(false);
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    localStorage.setItem('cybershield_game_stats', JSON.stringify(stats));
  }, [stats]);

  const addXP = useCallback((amount: number, reason?: string) => {
    setStats(prev => {
      const multipliedAmount = Math.floor(amount * prev.multiplier);
      const newXp = prev.xp + multipliedAmount;
      const newTotalXp = prev.totalXp + multipliedAmount;
      let newLevel = prev.level;
      let xpToNext = prev.xpToNextLevel;

      // Check for level up
      if (newXp >= xpToNext) {
        const remainingXp = newXp - xpToNext;
        newLevel += 1;
        xpToNext = calculateXPForLevel(newLevel);
        
        // Level up animation
        setIsLevelingUp(true);
        setTimeout(() => setIsLevelingUp(false), 1000);

        // Level-based achievements
        if (newLevel === 5) unlockAchievement('level_5');
        if (newLevel === 10) unlockAchievement('level_10');

        return {
          ...prev,
          level: newLevel,
          xp: remainingXp,
          totalXp: newTotalXp,
          xpToNextLevel: xpToNext
        };
      }

      return {
        ...prev,
        xp: newXp,
        totalXp: newTotalXp
      };
    });
  }, []);

  const unlockAchievement = useCallback((achievementId: string) => {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return;

    setStats(prev => {
      if (prev.achievements.some(a => a.id === achievementId)) return prev;

      const newAchievement = {
        ...achievement,
        unlockedAt: new Date(),
        isNew: true
      };

      setNewAchievements(current => [...current, newAchievement]);

      // Achievement XP rewards
      const xpReward = {
        bronze: 25,
        silver: 50,
        gold: 100,
        platinum: 200,
        diamond: 500
      }[achievement.rarity];

      setTimeout(() => addXP(xpReward, `Achievement: ${achievement.name}`), 500);

      return {
        ...prev,
        achievements: [...prev.achievements, newAchievement]
      };
    });
  }, [addXP]);

  const incrementStreak = useCallback(() => {
    setStats(prev => {
      const newStreak = prev.currentStreak + 1;
      const newMaxStreak = Math.max(newStreak, prev.maxStreak);
      
      // Streak multiplier
      const multiplier = Math.min(1 + (newStreak * 0.1), 3);

      // Streak achievements
      if (newStreak === 5) unlockAchievement('streak_5');
      if (newStreak === 10) unlockAchievement('streak_10');

      return {
        ...prev,
        currentStreak: newStreak,
        maxStreak: newMaxStreak,
        multiplier
      };
    });
  }, [unlockAchievement]);

  const resetStreak = useCallback(() => {
    setStats(prev => ({
      ...prev,
      currentStreak: 0,
      multiplier: 1
    }));
  }, []);

  const testPassword = useCallback((score: number) => {
    setStats(prev => {
      const newPasswordsTested = prev.passwordsTested + 1;
      
      // First password test achievement
      if (newPasswordsTested === 1) {
        unlockAchievement('first_test');
      }
      if (newPasswordsTested === 5) {
        unlockAchievement('password_novice');
      }

      return {
        ...prev,
        passwordsTested: newPasswordsTested
      };
    });

    // XP based on password strength
    const xpRewards = [5, 10, 20, 40, 80]; // XP for scores 0-4
    addXP(xpRewards[score], `Password Analysis (${['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'][score]})`);

    // Handle strong passwords
    if (score >= 3) {
      setStats(prev => {
        const newStrongCount = prev.strongPasswordsCreated + 1;
        
        if (newStrongCount === 1) unlockAchievement('security_aware');
        if (newStrongCount === 10 && score === 4) unlockAchievement('perfectionist');
        
        return {
          ...prev,
          strongPasswordsCreated: newStrongCount
        };
      });
      
      incrementStreak();
    } else {
      resetStreak();
    }
  }, [addXP, unlockAchievement, incrementStreak, resetStreak]);

  const clearNewAchievements = useCallback(() => {
    setNewAchievements([]);
    setStats(prev => ({
      ...prev,
      achievements: prev.achievements.map(a => ({ ...a, isNew: false }))
    }));
  }, []);

  return (
    <GameContext.Provider value={{
      stats,
      addXP,
      unlockAchievement,
      incrementStreak,
      resetStreak,
      testPassword,
      isLevelingUp,
      newAchievements,
      clearNewAchievements
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};