import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, Mail, ExternalLink, Calendar, User } from 'lucide-react';

interface Email {
  id: string;
  subject: string;
  sender: string;
  senderEmail: string;
  date: string;
  content: string;
  isPhishing: boolean;
  redFlags: string[];
  explanation: string;
}

export const EmailTraining: React.FC = () => {
  const [currentEmail, setCurrentEmail] = useState(0);
  const [userChoice, setUserChoice] = useState<'safe' | 'phishing' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completedEmails, setCompletedEmails] = useState<Set<number>>(new Set());

  const emails: Email[] = [
    {
      id: '1',
      subject: 'Urgent: Your Account Will Be Suspended',
      sender: 'Security Team',
      senderEmail: 'security@bankofamerica-security.net',
      date: 'Today, 2:30 PM',
      content: `Dear Customer,

We have detected suspicious activity on your account. Your account will be SUSPENDED within 24 hours unless you verify your identity immediately.

Click here to verify your account: http://bankofamerica-verify.net/login

This is an urgent security measure to protect your account.

Best regards,
Bank of America Security Team

IMPORTANT: Failure to respond will result in permanent account closure.`,
      isPhishing: true,
      redFlags: [
        'Suspicious domain: bankofamerica-security.net (not official)',
        'Generic greeting: "Dear Customer"',
        'Urgent threatening language',
        'Suspicious verification link',
        'Pressure tactics and threats'
      ],
      explanation: 'This is a classic phishing email. Banks never ask for verification via email links, and the domain is fake. Real Bank of America emails come from @bankofamerica.com domains.'
    },
    {
      id: '2',
      subject: 'Your Package Delivery Update',
      sender: 'UPS',
      senderEmail: 'notifications@ups.com',
      date: 'Yesterday, 10:15 AM',
      content: `Hello,

Your package with tracking number 1Z999AA1234567890 has been updated.

Delivery Status: Out for Delivery
Expected Delivery: Today by 6:00 PM
Delivery Address: 123 Main Street, Your City

You can track your package at: https://www.ups.com/track

Thank you for choosing UPS!

UPS Customer Service`,
      isPhishing: false,
      redFlags: [],
      explanation: 'This appears to be a legitimate UPS notification. It has a real tracking number, official domain (@ups.com), and doesn\'t ask for personal information or urgent action.'
    },
    {
      id: '3',
      subject: 'Congratulations! You\'ve Won $1,000,000!',
      sender: 'International Lottery Commission',
      senderEmail: 'winner@lottery-international.biz',
      date: '2 days ago',
      content: `CONGRATULATIONS!!!

You have been selected as the winner of our International Lottery! You have won $1,000,000 USD!

To claim your prize, please provide the following information:
- Full Name
- Address
- Phone Number  
- Bank Account Details
- Social Security Number

Send this information to: claims@lottery-international.biz

You must claim within 72 hours or forfeit your winnings!

Dr. James Mitchell
International Lottery Commission`,
      isPhishing: true,
      redFlags: [
        'Too good to be true prize',
        'Requests sensitive personal information',
        'Suspicious domain: lottery-international.biz',
        'Pressure to act quickly',
        'Asks for bank and SSN details via email'
      ],
      explanation: 'This is a classic lottery scam. Legitimate lotteries don\'t contact winners by email, and they never ask for personal information or fees upfront.'
    },
    {
      id: '4',
      subject: 'Meeting Reminder: Project Review Tomorrow',
      sender: 'Sarah Johnson',
      senderEmail: 'sarah.johnson@yourcompany.com',
      date: 'Today, 9:00 AM',
      content: `Hi Team,

Just a friendly reminder about our project review meeting tomorrow at 2:00 PM in Conference Room B.

Please bring:
- Project status reports
- Budget updates
- Timeline revisions

If you can't make it, please let me know ASAP so we can reschedule.

Thanks!
Sarah

Sarah Johnson
Project Manager
Your Company Inc.
Phone: (555) 123-4567`,
      isPhishing: false,
      redFlags: [],
      explanation: 'This appears to be a legitimate internal work email. It\'s from a company domain, has appropriate content for a work context, and includes proper contact information.'
    },
    {
      id: '5',
      subject: 'Apple ID Locked - Immediate Action Required',
      sender: 'Apple Support',
      senderEmail: 'support@apple-security.org',
      date: 'Today, 11:45 AM',
      content: `Dear Apple Customer,

Your Apple ID has been temporarily locked due to suspicious sign-in attempts from an unknown device.

Device: Windows PC
Location: Unknown
Time: Today at 11:30 AM

To unlock your account, click here: http://apple-unlock.org/verify

If this wasn't you, your account may be compromised. Act immediately to secure your account.

Apple Security Team
Do not reply to this email.`,
      isPhishing: true,
      redFlags: [
        'Fake domain: apple-security.org (Apple uses @apple.com)',
        'Suspicious unlock link to non-Apple domain',
        'Generic greeting and urgent language',
        'Creates fear about account security',
        'Instructions not to reply (to avoid detection)'
      ],
      explanation: 'This is a phishing email impersonating Apple. Real Apple security emails come from @apple.com, and Apple provides account security through their official website, not email links.'
    }
  ];

  const handleChoice = (choice: 'safe' | 'phishing') => {
    setUserChoice(choice);
    setShowResult(true);
    
    const email = emails[currentEmail];
    const isCorrect = (choice === 'phishing' && email.isPhishing) || (choice === 'safe' && !email.isPhishing);
    
    if (isCorrect && !completedEmails.has(currentEmail)) {
      setScore(score + 1);
      setCompletedEmails(new Set(completedEmails).add(currentEmail));
    }
  };

  const nextEmail = () => {
    if (currentEmail < emails.length - 1) {
      setCurrentEmail(currentEmail + 1);
      setUserChoice(null);
      setShowResult(false);
    }
  };

  const resetTraining = () => {
    setCurrentEmail(0);
    setUserChoice(null);
    setShowResult(false);
    setScore(0);
    setCompletedEmails(new Set());
  };

  const email = emails[currentEmail];
  const isCorrect = showResult && (
    (userChoice === 'phishing' && email.isPhishing) || 
    (userChoice === 'safe' && !email.isPhishing)
  );

  return (
    <div className="space-y-8">
      <div className="surface-card p-8 rounded-2xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold gradient-text">Email Security Training</h2>
                <p className="text-muted-foreground">Practice identifying phishing emails in realistic scenarios</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2 font-medium">
              Email {currentEmail + 1} of {emails.length}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Training Score:</span>
              <Badge variant={score > emails.length / 2 ? "default" : "secondary"} className="px-3 py-1">
                {score}/{emails.length} correct
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={resetTraining} className="rounded-lg">
              Reset Training
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Email Content */}
        <div className="lg:col-span-2">
          <Card className="bg-card shadow-card">
            {/* Email Header */}
            <div className="p-4 border-b border-border">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span className="font-medium">{email.sender}</span>
                  <span className="text-sm text-muted-foreground">&lt;{email.senderEmail}&gt;</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{email.date}</span>
                </div>
                <h3 className="text-lg font-semibold">{email.subject}</h3>
              </div>
            </div>

            {/* Email Body */}
            <div className="p-6">
              <div className="whitespace-pre-line text-foreground bg-secondary/20 p-4 rounded-lg font-mono text-sm">
                {email.content}
              </div>
            </div>

            {/* Action Buttons */}
            {!showResult && (
              <div className="p-6 border-t border-border">
                <div className="space-y-4">
                  <p className="text-sm font-medium">Is this email safe or a phishing attempt?</p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => handleChoice('safe')}
                      className="flex-1 border-green-500 text-green-700 hover:bg-green-50"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Safe Email
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleChoice('phishing')}
                      className="flex-1 border-red-500 text-red-700 hover:bg-red-50"
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Phishing Attempt
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Analysis Panel */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-card shadow-card">
            <h3 className="font-semibold mb-4">Analysis</h3>
            
            {showResult ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${
                  isCorrect 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5" />
                    )}
                    <span className="font-medium">
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </span>
                  </div>
                  <p className="text-sm">
                    This email is {email.isPhishing ? 'a phishing attempt' : 'legitimate'}.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Explanation:</h4>
                  <p className="text-sm text-muted-foreground">
                    {email.explanation}
                  </p>
                </div>

                {email.redFlags.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2 text-red-600">Red Flags:</h4>
                    <ul className="space-y-1">
                      {email.redFlags.map((flag, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <span className="text-red-500 mt-1">•</span>
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4">
                  {currentEmail < emails.length - 1 ? (
                    <Button onClick={nextEmail} className="w-full">
                      Next Email
                    </Button>
                  ) : (
                    <div className="text-center">
                      <p className="mb-3 font-medium">Training Complete!</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Final Score: {score}/{emails.length}
                      </p>
                      <Button onClick={resetTraining} className="w-full">
                        Start Over
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                <p className="mb-4">
                  Carefully examine this email for signs of phishing attempts.
                </p>
                <p className="mb-4">Look for:</p>
                <ul className="space-y-1 mb-4">
                  <li>• Suspicious sender addresses</li>
                  <li>• Urgent or threatening language</li>
                  <li>• Requests for personal information</li>
                  <li>• Suspicious links or attachments</li>
                  <li>• Generic greetings</li>
                  <li>• Poor grammar or spelling</li>
                </ul>
                <p>Make your decision and see how you did!</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};