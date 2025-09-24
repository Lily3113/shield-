import zxcvbn from 'zxcvbn';

export interface PasswordAnalysis {
  score: number; // 0-4
  strengthLabel: string;
  crackTime: string;
  crackTimeSeconds: number;
  feedback: string[];
  suggestions: string[];
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
  length: number;
}

export const analyzePassword = (password: string): PasswordAnalysis => {
  const result = zxcvbn(password);
  
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSymbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  
  // Enhanced feedback
  const feedback = [];
  if (password.length < 8) feedback.push('Too short - use at least 8 characters');
  if (password.length < 12) feedback.push('Consider using 12+ characters for better security');
  if (!hasUppercase) feedback.push('Add uppercase letters (A-Z)');
  if (!hasLowercase) feedback.push('Add lowercase letters (a-z)');
  if (!hasNumbers) feedback.push('Add numbers (0-9)');
  if (!hasSymbols) feedback.push('Add symbols (!@#$%^&*)');
  if (result.feedback.warning) feedback.push(result.feedback.warning);
  
  return {
    score: result.score,
    strengthLabel: strengthLabels[result.score],
    crackTime: result.crack_times_display.offline_slow_hashing_1e4_per_second,
    crackTimeSeconds: result.crack_times_seconds.offline_slow_hashing_1e4_per_second,
    feedback: feedback,
    suggestions: result.feedback.suggestions,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSymbols,
    length: password.length,
  };
};

export const formatCrackTime = (seconds: number): string => {
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} years`;
  return 'centuries';
};

export const getStrengthColor = (score: number): string => {
  switch (score) {
    case 0:
    case 1:
      return 'cyber-danger';
    case 2:
      return 'cyber-warning';
    case 3:
      return 'cyber-glow';
    case 4:
      return 'cyber-success';
    default:
      return 'cyber-danger';
  }
};