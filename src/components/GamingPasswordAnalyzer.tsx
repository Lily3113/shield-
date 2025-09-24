import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Trophy, Target, Book, Mail, Eye } from 'lucide-react';
import { GameHUD } from './GameHUD';
import { PasswordAnalyzer } from './PasswordAnalyzer';
import { PhishingLessons } from './PhishingLessons';
import { EmailTraining } from './EmailTraining';
import { useGame } from '@/contexts/GameContext';

export const GamingPasswordAnalyzer: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Game HUD */}
      <GameHUD />

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="relative p-8 space-y-8">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-4">
              <div className="relative">
                <Shield className="w-12 h-12 text-primary floating-element" />
                <div className="absolute inset-0 w-12 h-12 bg-primary/20 rounded-full blur-xl"></div>
              </div>
              <div className="space-y-2">
                <h1 className="text-5xl font-bold hero-gradient tracking-tight">
                  CyberShield Academy
                </h1>
                <div className="h-1 w-24 bg-gradient-primary rounded-full mx-auto"></div>
              </div>
              <div className="relative">
                <Target className="w-12 h-12 text-accent floating-element" style={{animationDelay: '2s'}} />
                <div className="absolute inset-0 w-12 h-12 bg-accent/20 rounded-full blur-xl"></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-foreground/80">
                Master Cybersecurity Skills
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Interactive training platform designed to build real-world security expertise through hands-on learning and practical exercises.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                <Trophy className="w-4 h-4 mr-2" />
                Interactive Learning
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                <Target className="w-4 h-4 mr-2" />
                Practical Skills
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                <Shield className="w-4 h-4 mr-2" />
                Real Scenarios
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="analyzer" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-surface/50 backdrop-blur-sm border border-primary/10 p-1 rounded-xl">
              <TabsTrigger 
                value="analyzer" 
                className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md"
              >
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Password Lab</span>
                <span className="sm:hidden">Lab</span>
              </TabsTrigger>
              <TabsTrigger 
                value="phishing" 
                className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Phishing</span>
                <span className="sm:hidden">Phish</span>
              </TabsTrigger>
              <TabsTrigger 
                value="emails" 
                className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Email Security</span>
                <span className="sm:hidden">Email</span>
              </TabsTrigger>
              <TabsTrigger 
                value="lessons" 
                className="flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg transition-all duration-200 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md"
              >
                <Book className="w-4 h-4" />
                <span className="hidden sm:inline">Resources</span>
                <span className="sm:hidden">Info</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analyzer" className="mt-8">
              <div className="animate-slide-up">
                <PasswordAnalyzer />
              </div>
            </TabsContent>

            <TabsContent value="phishing" className="mt-8">
              <div className="animate-slide-up">
                <PhishingLessons />
              </div>
            </TabsContent>

            <TabsContent value="emails" className="mt-8">
              <div className="animate-slide-up">
                <EmailTraining />
              </div>
            </TabsContent>

            <TabsContent value="lessons" className="mt-8">
              <div className="animate-slide-up">
                <div className="text-center py-16">
                  <div className="relative inline-block mb-6">
                    <Book className="w-20 h-20 text-primary/60 mx-auto floating-element" />
                    <div className="absolute inset-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl mx-auto"></div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 gradient-text">Learning Resources</h3>
                  <p className="text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
                    Expand your cybersecurity knowledge with curated resources, guidelines, and industry best practices.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="surface-card interactive-card p-6 rounded-xl">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Shield className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">NIST Framework</h4>
                      <p className="text-sm text-muted-foreground">Industry-standard cybersecurity frameworks and compliance guidelines.</p>
                    </div>
                    <div className="surface-card interactive-card p-6 rounded-xl">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                        <Eye className="w-6 h-6 text-accent" />
                      </div>
                      <h4 className="font-semibold mb-2">Threat Intelligence</h4>
                      <p className="text-sm text-muted-foreground">Latest security threats, attack vectors, and protection strategies.</p>
                    </div>
                    <div className="surface-card interactive-card p-6 rounded-xl md:col-span-2 lg:col-span-1">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                        <Target className="w-6 h-6 text-secondary" />
                      </div>
                      <h4 className="font-semibold mb-2">Best Practices</h4>
                      <p className="text-sm text-muted-foreground">Proven security methods and organizational policies.</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};