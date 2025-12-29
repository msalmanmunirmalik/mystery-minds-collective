import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Medal, Award } from 'lucide-react';
import { useLeaderboard } from '@/hooks/useGameResults';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const Leaderboard = () => {
  const { user } = useAuth();
  const { data: leaders = [], isLoading } = useLeaderboard('all_time');

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="h-6 w-6 text-mystery-gold" />;
      case 1: return <Medal className="h-6 w-6 text-gray-400" />;
      case 2: return <Award className="h-6 w-6 text-amber-700" />;
      default: return <span className="font-bold text-muted-foreground w-6 text-center">{index + 1}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-4 bg-mystery-gold/10 rounded-3xl">
            <Trophy className="h-10 w-10 text-mystery-gold" />
          </div>
          <h1 className="text-4xl font-fredoka font-bold">Leaderboard</h1>
          <p className="text-muted-foreground mt-2">Top detectives of all time</p>
        </div>

        {/* Leaderboard List */}
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground animate-pulse">
            Loading leaderboard...
          </div>
        ) : leaders.length === 0 ? (
          <div className="card-playful p-8 text-center">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="font-fredoka font-semibold text-lg mb-2">No Detectives Yet</h3>
            <p className="text-muted-foreground mb-4">Be the first to solve a mystery!</p>
            <Link to="/auth" className="text-primary hover:underline font-medium">
              Create an account to start
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {leaders.map((leader, index) => (
              <div
                key={leader.id}
                className={cn(
                  'card-playful p-4 flex items-center gap-4 animate-fade-in',
                  index < 3 && 'border-mystery-gold/30'
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Rank */}
                <div className="flex-shrink-0 w-8 flex justify-center">
                  {getRankIcon(index)}
                </div>

                {/* Avatar */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  {leader.avatar_url || '🕵️'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-fredoka font-semibold truncate">{leader.display_name}</div>
                  <div className="text-sm text-muted-foreground">{leader.detective_rank}</div>
                </div>

                {/* Stats */}
                <div className="flex-shrink-0 text-right">
                  <div className="font-fredoka font-bold text-primary">{leader.correct_answers}</div>
                  <div className="text-xs text-muted-foreground">correct</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Current User Prompt */}
        {!user && (
          <div className="mt-8 text-center card-playful p-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <p className="text-muted-foreground mb-4">Join the competition!</p>
            <Link to="/auth" className="text-primary hover:underline font-semibold">
              Sign up to track your rank
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
