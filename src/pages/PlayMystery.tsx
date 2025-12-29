import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getMysteryById, Mystery, Clue, getCategoryLabel, getDifficultyLabel } from '@/data/mysteries';
import { cn } from '@/lib/utils';
import { Clock, FileText, User, Calendar, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useSaveGameResult } from '@/hooks/useGameResults';
import { useToast } from '@/hooks/use-toast';

type GamePhase = 'intro' | 'playing' | 'answering' | 'revealed';

const PlayMystery = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const saveResult = useSaveGameResult();
  const { toast } = useToast();
  const [mystery, setMystery] = useState<Mystery | null>(null);
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [timeLeft, setTimeLeft] = useState(300);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [revealedClues, setRevealedClues] = useState<string[]>([]);
  const startTimeRef = useRef<number>(0);
  const resultSavedRef = useRef(false);

  useEffect(() => {
    if (id) {
      const found = getMysteryById(id);
      if (found) {
        setMystery(found);
        setTimeLeft(found.timeLimit);
      } else {
        navigate('/select');
      }
    }
  }, [id, navigate]);

  // Timer
  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      setPhase('answering');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, timeLeft]);

  const startGame = useCallback(() => {
    setPhase('playing');
    startTimeRef.current = Date.now();
    resultSavedRef.current = false;
    // Reveal clues progressively
    if (mystery) {
      mystery.clues.forEach((clue, index) => {
        setTimeout(() => {
          setRevealedClues(prev => [...prev, clue.id]);
        }, index * 800);
      });
    }
  }, [mystery]);

  const submitAnswer = useCallback(async () => {
    if (!mystery || selectedAnswer === null || resultSavedRef.current) return;
    
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
    const isCorrect = selectedAnswer === mystery.correctAnswer;
    
    setPhase('revealed');

    // Save result if user is logged in
    if (user) {
      resultSavedRef.current = true;
      try {
        await saveResult.mutateAsync({
          mystery_id: mystery.id,
          category: mystery.category,
          difficulty: mystery.difficulty,
          is_correct: isCorrect,
          time_taken_seconds: timeTaken
        });
        
        if (isCorrect) {
          toast({
            title: '🎉 Case Solved!',
            description: 'Your progress has been saved.'
          });
        }
      } catch (error) {
        console.error('Failed to save result:', error);
      }
    }
  }, [mystery, selectedAnswer, user, saveResult, toast]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getClueIcon = (type: Clue['type']) => {
    switch (type) {
      case 'evidence': return <FileText className="h-4 w-4" />;
      case 'witness': return <User className="h-4 w-4" />;
      case 'timeline': return <Calendar className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (!mystery) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading mystery...</div>
      </div>
    );
  }

  // Intro Phase
  if (phase === 'intro') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center animate-fade-in">
          {/* Mystery Box Animation */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-primary/10 rounded-3xl mystery-box-shadow animate-bounce-subtle">
              <span className="text-7xl">📦</span>
            </div>
          </div>

          {/* Badges */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className={cn(
              'px-3 py-1 rounded-full text-sm font-medium',
              mystery.category === 'crime' && 'bg-category-crime/10 text-category-crime',
              mystery.category === 'science' && 'bg-category-science/10 text-category-science',
              mystery.category === 'history' && 'bg-category-history/10 text-category-history',
              mystery.category === 'logic' && 'bg-category-logic/10 text-category-logic'
            )}>
              {getCategoryLabel(mystery.category)}
            </span>
            <span className={cn(
              'px-3 py-1 rounded-full text-sm font-medium',
              mystery.difficulty === 'easy' && 'bg-difficulty-easy/10 text-difficulty-easy',
              mystery.difficulty === 'medium' && 'bg-difficulty-medium/10 text-difficulty-medium',
              mystery.difficulty === 'hard' && 'bg-difficulty-hard/10 text-difficulty-hard'
            )}>
              {getDifficultyLabel(mystery.difficulty)}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-fredoka font-bold mb-4">{mystery.title}</h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            You have <span className="font-bold text-primary">{Math.floor(mystery.timeLimit / 60)} minutes</span> to solve this mystery. 
            Read the clues carefully and identify the answer!
          </p>

          {!user && (
            <p className="text-sm text-muted-foreground mb-4">
              <a href="/auth" className="text-primary hover:underline">Sign in</a> to save your progress and earn badges!
            </p>
          )}

          <Button 
            size="lg" 
            onClick={startGame}
            className="btn-playful mystery-gradient text-lg px-8 py-6"
          >
            Open the Mystery Box
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Playing & Answering Phases
  if (phase === 'playing' || phase === 'answering') {
    return (
      <div className="min-h-screen bg-background">
        {/* Timer Header */}
        <div className={cn(
          'sticky top-0 z-50 py-4 px-4 border-b backdrop-blur-md',
          timeLeft <= 60 ? 'bg-destructive/10 border-destructive/30' : 'bg-background/80 border-border'
        )}>
          <div className="container mx-auto flex items-center justify-between">
            <h2 className="font-fredoka font-semibold text-lg truncate">{mystery.title}</h2>
            <div className={cn(
              'flex items-center gap-2 font-fredoka text-2xl font-bold',
              timeLeft <= 60 && 'text-destructive timer-urgent'
            )}>
              <Clock className="h-6 w-6" />
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Scenario */}
            <div className="card-playful p-6 mb-8 animate-fade-in">
              <h3 className="font-fredoka font-semibold text-lg mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-mystery-gold" />
                The Case
              </h3>
              <p className="text-foreground leading-relaxed">{mystery.scenario}</p>
            </div>

            {/* Clues Grid */}
            <div className="mb-8">
              <h3 className="font-fredoka font-semibold text-lg mb-4">Evidence & Clues</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {mystery.clues.map((clue) => (
                  <div
                    key={clue.id}
                    className={cn(
                      'clue-card transition-all duration-500',
                      revealedClues.includes(clue.id) 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-4'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      {getClueIcon(clue.type)}
                      <span className="font-fredoka font-medium text-sm">{clue.title}</span>
                    </div>
                    <p className="text-sm text-foreground">{clue.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Answer Section */}
            {(phase === 'answering' || timeLeft <= 60) && (
              <div className="animate-fade-in">
                <div className="card-playful p-6">
                  <h3 className="font-fredoka font-semibold text-lg mb-4">
                    {phase === 'answering' ? "⏰ Time's up! Submit your answer:" : "Ready to solve? Choose your answer:"}
                  </h3>
                  <div className="space-y-3">
                    {mystery.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedAnswer(index)}
                        className={cn(
                          'w-full text-left p-4 rounded-xl border-2 transition-all',
                          selectedAnswer === index
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50 bg-card'
                        )}
                      >
                        <span className="font-medium">{option}</span>
                      </button>
                    ))}
                  </div>
                  <Button
                    onClick={submitAnswer}
                    disabled={selectedAnswer === null}
                    className="w-full mt-4 btn-playful mystery-gradient"
                    size="lg"
                  >
                    Submit Answer
                  </Button>
                </div>
              </div>
            )}

            {phase === 'playing' && timeLeft > 60 && (
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={() => setPhase('answering')}
                  className="btn-playful"
                >
                  I'm ready to answer
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Revealed Phase
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Result Card */}
        <div className={cn(
          'card-playful p-8 text-center mb-8 animate-scale-in',
          selectedAnswer === mystery.correctAnswer
            ? 'border-difficulty-easy'
            : 'border-destructive'
        )}>
          <div className="mb-4">
            {selectedAnswer === mystery.correctAnswer ? (
              <>
                <div className="inline-flex items-center justify-center w-20 h-20 bg-difficulty-easy/20 rounded-full mb-4">
                  <CheckCircle2 className="h-10 w-10 text-difficulty-easy" />
                </div>
                <h2 className="text-3xl font-fredoka font-bold text-difficulty-easy">Brilliant Detective!</h2>
                <p className="text-muted-foreground">You solved the mystery!</p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center justify-center w-20 h-20 bg-destructive/20 rounded-full mb-4">
                  <span className="text-4xl">🔍</span>
                </div>
                <h2 className="text-3xl font-fredoka font-bold text-destructive">Not Quite!</h2>
                <p className="text-muted-foreground">The mystery continues...</p>
              </>
            )}
          </div>
        </div>

        {/* Your Answer */}
        {selectedAnswer !== null && (
          <div className="card-playful p-6 mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-fredoka font-semibold mb-2">Your Answer:</h3>
            <p className={cn(
              'p-3 rounded-lg',
              selectedAnswer === mystery.correctAnswer
                ? 'bg-difficulty-easy/10 text-difficulty-easy'
                : 'bg-destructive/10 text-destructive'
            )}>
              {mystery.options[selectedAnswer]}
            </p>
          </div>
        )}

        {/* Correct Answer */}
        {selectedAnswer !== mystery.correctAnswer && (
          <div className="card-playful p-6 mb-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-fredoka font-semibold mb-2">Correct Answer:</h3>
            <p className="p-3 rounded-lg bg-difficulty-easy/10 text-difficulty-easy">
              {mystery.options[mystery.correctAnswer]}
            </p>
          </div>
        )}

        {/* Solution */}
        <div className="card-playful p-6 mb-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="font-fredoka font-semibold mb-3 flex items-center gap-2">
            <span className="text-xl">🔓</span> The Solution
          </h3>
          <p className="text-foreground leading-relaxed">{mystery.solution}</p>
        </div>

        {/* Learning */}
        <div className="card-playful p-6 mb-8 bg-primary/5 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <h3 className="font-fredoka font-semibold mb-3 flex items-center gap-2">
            <span className="text-xl">💡</span> What You Learned
          </h3>
          <p className="text-muted-foreground leading-relaxed">{mystery.learning}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <Button
            onClick={() => navigate('/select')}
            className="flex-1 btn-playful mystery-gradient"
            size="lg"
          >
            Solve Another Mystery
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setPhase('intro');
              setTimeLeft(mystery.timeLimit);
              setSelectedAnswer(null);
              setRevealedClues([]);
              resultSavedRef.current = false;
            }}
            className="flex-1 btn-playful"
            size="lg"
          >
            Try Again
          </Button>
        </div>

        {/* Sign up prompt */}
        {!user && (
          <div className="mt-8 text-center card-playful p-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <p className="text-muted-foreground">
              <a href="/auth" className="text-primary hover:underline font-medium">Sign up</a> to track your progress, earn badges, and compete on the leaderboard!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayMystery;
