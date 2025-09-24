import React from 'react';
import { Card } from '@/components/ui/card';
import { Lightbulb, Shield, Key, Globe } from 'lucide-react';

export const SecurityTips: React.FC = () => {
  const tips = [
    {
      icon: <Key className="w-5 h-5 text-primary" />,
      title: "Use Passphrases",
      description: "Combine 4-6 random words: 'BlueBanana!Jump7$Mountain' is stronger than 'P@ssw0rd123'"
    },
    {
      icon: <Shield className="w-5 h-5 text-primary" />,
      title: "Never Reuse Passwords",
      description: "Use unique passwords for every account. A password manager helps manage them all."
    },
    {
      icon: <Globe className="w-5 h-5 text-primary" />,
      title: "Enable 2FA",
      description: "Add two-factor authentication wherever possible. Even if your password is compromised, you're protected."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-primary" />,
      title: "Length > Complexity",
      description: "A long passphrase is better than a short complex password. Aim for 12+ characters minimum."
    }
  ];

  return (
    <Card className="p-6 cyber-border bg-card/50 backdrop-blur-sm animate-slide-up">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Security Best Practices</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="flex gap-3 p-4 rounded-lg bg-muted/20 border border-border/30 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex-shrink-0 mt-0.5">
                {tip.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-medium text-sm">{tip.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
          <p className="text-sm text-primary font-medium">
            💡 Pro Tip: Consider using a password manager like Bitwarden, 1Password, or LastPass to generate and store unique passwords for all your accounts.
          </p>
        </div>
      </div>
    </Card>
  );
};