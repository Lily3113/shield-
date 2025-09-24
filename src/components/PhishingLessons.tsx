import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, CheckCircle, Eye, Mail, Link } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  quiz: {
    question: string;
    options: string[];
    correct: number;
  };
  completed: boolean;
}

export const PhishingLessons: React.FC = () => {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const lessons: Lesson[] = [
    {
      id: '1',
      title: 'What is Phishing?',
      description: 'Learn the basics of phishing attacks and how they work.',
      content: `Phishing is a type of social engineering attack where criminals try to trick you into revealing sensitive information like passwords, credit card numbers, or personal data.

      **Common phishing methods:**
      • Fake emails that look like they're from trusted companies
      • Malicious websites that copy legitimate login pages
      • Text messages with suspicious links
      • Phone calls from fake "support" representatives

      **Warning signs:**
      • Urgent language ("Act now!" or "Your account will be closed!")
      • Generic greetings ("Dear Customer" instead of your name)
      • Suspicious email addresses or domains
      • Requests for sensitive information via email`,
      quiz: {
        question: 'Which of these is a common sign of a phishing email?',
        options: [
          'Personal greeting using your full name',
          'Urgent language demanding immediate action',
          'Email from a verified company domain',
          'Professional formatting and spelling'
        ],
        correct: 1
      },
      completed: false
    },
    {
      id: '2',
      title: 'Email Red Flags',
      description: 'Identify suspicious elements in emails that indicate phishing attempts.',
      content: `Learning to spot red flags in emails is crucial for avoiding phishing attacks.

      **Email red flags to watch for:**
      • **Sender mismatch**: The "From" name doesn't match the email address
      • **Suspicious domains**: misspelled or similar-looking domains (like "gmai1.com" instead of "gmail.com")
      • **Poor grammar**: Professional companies proofread their emails
      • **Generic greetings**: "Dear Sir/Madam" instead of your name
      • **Urgent threats**: "Your account will be deleted in 24 hours"
      • **Unexpected attachments**: especially .exe, .zip, or .scr files
      • **Suspicious links**: hover over links to see where they really go

      **Always verify independently**: If you receive an unexpected email from your bank or a service you use, contact them directly through their official website or phone number.`,
      quiz: {
        question: 'What should you do if you receive an unexpected email claiming to be from your bank asking you to verify your account?',
        options: [
          'Click the link and enter your information immediately',
          'Reply to the email with your account details',
          'Contact your bank directly using their official phone number',
          'Forward the email to all your contacts as a warning'
        ],
        correct: 2
      },
      completed: false
    },
    {
      id: '3',
      title: 'Social Engineering Tactics',
      description: 'Understand psychological tricks used in phishing attacks.',
      content: `Social engineering exploits human psychology to manipulate people into revealing information or performing actions.

      **Common psychological tactics:**
      • **Fear**: "Your account has been compromised!"
      • **Urgency**: "Act within 24 hours or lose access"
      • **Authority**: Impersonating bosses, IT staff, or officials
      • **Curiosity**: "You have a package waiting" or "Someone tagged you in a photo"
      • **Trust**: Using familiar brands, names, or relationships
      • **Greed**: "You've won a prize!" or "Limited time offer"

      **How to protect yourself:**
      • Take time to think before acting on urgent requests
      • Verify requests through a different communication channel
      • Be skeptical of unsolicited offers or threats
      • Question requests for sensitive information
      • Trust your instincts if something feels wrong`,
      quiz: {
        question: 'A phishing email uses fear by claiming your account will be deleted unless you act immediately. What is this tactic called?',
        options: [
          'Authority impersonation',
          'Urgency and fear manipulation',
          'Trust exploitation',
          'Curiosity baiting'
        ],
        correct: 1
      },
      completed: false
    }
  ];

  const [lessonData, setLessonData] = useState(lessons);

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) return;
    
    setShowResult(true);
    if (selectedAnswer === lessonData[currentLesson].quiz.correct) {
      const updatedLessons = [...lessonData];
      updatedLessons[currentLesson].completed = true;
      setLessonData(updatedLessons);
    }
  };

  const nextLesson = () => {
    if (currentLesson < lessonData.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setShowQuiz(false);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const completedLessons = lessonData.filter(l => l.completed).length;
  const progress = (completedLessons / lessonData.length) * 100;

  return (
    <div className="space-y-8">
      <div className="surface-card p-8 rounded-2xl">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold gradient-text">Phishing Awareness Training</h2>
              <p className="text-muted-foreground">Learn to identify and defend against phishing attacks</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-medium">
              <span>Course Progress</span>
              <span>{completedLessons}/{lessonData.length} lessons • {Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-3 bg-surface" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-4 bg-card shadow-card">
            <h3 className="font-semibold mb-4">Lessons</h3>
            <div className="space-y-2">
              {lessonData.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setCurrentLesson(index);
                    setShowQuiz(false);
                    setSelectedAnswer(null);
                    setShowResult(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    currentLesson === index
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{lesson.title}</div>
                      <div className="text-xs opacity-80">{lesson.description}</div>
                    </div>
                    {lesson.completed && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card className="p-6 bg-card shadow-card">
            {!showQuiz ? (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">Lesson {currentLesson + 1}</Badge>
                    {lessonData[currentLesson].completed && (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{lessonData[currentLesson].title}</h3>
                </div>

                <div className="prose prose-sm max-w-none">
                  <div className="whitespace-pre-line text-foreground">
                    {lessonData[currentLesson].content}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button onClick={() => setShowQuiz(true)} className="flex-1">
                    Take Quiz
                  </Button>
                  {currentLesson < lessonData.length - 1 && (
                    <Button variant="outline" onClick={nextLesson}>
                      Skip to Next
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <Badge variant="secondary">Quiz</Badge>
                  <h3 className="text-xl font-bold mt-2">Test Your Knowledge</h3>
                </div>

                <div className="space-y-4">
                  <p className="font-medium">{lessonData[currentLesson].quiz.question}</p>

                  <div className="space-y-2">
                    {lessonData[currentLesson].quiz.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedAnswer(index)}
                        disabled={showResult}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          selectedAnswer === index
                            ? showResult
                              ? index === lessonData[currentLesson].quiz.correct
                                ? 'bg-green-100 border-green-500 text-green-800'
                                : 'bg-red-100 border-red-500 text-red-800'
                              : 'bg-primary/10 border-primary'
                            : showResult && index === lessonData[currentLesson].quiz.correct
                            ? 'bg-green-100 border-green-500 text-green-800'
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                        {option}
                      </button>
                    ))}
                  </div>

                  {showResult && (
                    <div className={`p-4 rounded-lg ${
                      selectedAnswer === lessonData[currentLesson].quiz.correct
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedAnswer === lessonData[currentLesson].quiz.correct ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-medium">Correct! Well done.</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          <span className="font-medium">
                            Incorrect. The correct answer is: {lessonData[currentLesson].quiz.options[lessonData[currentLesson].quiz.correct]}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3">
                    {!showResult ? (
                      <Button 
                        onClick={handleQuizSubmit} 
                        disabled={selectedAnswer === null}
                        className="flex-1"
                      >
                        Submit Answer
                      </Button>
                    ) : (
                      <>
                        <Button onClick={() => setShowQuiz(false)} variant="outline">
                          Back to Lesson
                        </Button>
                        {currentLesson < lessonData.length - 1 && (
                          <Button onClick={nextLesson} className="flex-1">
                            Next Lesson
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};