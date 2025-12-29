import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useProfile, useUserBadges, useAllBadges } from '@/hooks/useProfile';
import { useMyGameResults } from '@/hooks/useGameResults';
import { ArrowLeft, Trophy, Target, Clock, Zap, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

const AVATARS = ['🕵️', '🔍', '🧠', '💡', '🎯', '🔮', '🦉', '🐺'];

const Profile = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: userBadges = [] } = useUserBadges();
  const { data: allBadges = [] } = useAllBadges();
  const { data: recentGames = [] } = useMyGameResults();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading profile...</div>
      </div>
    );
  }

  if (!profile) return null;

  const earnedBadgeIds = new Set(userBadges.map(ub => ub.badge_id));
  const accuracy = profile.mysteries_solved > 0 
    ? Math.round((profile.correct_answers / profile.mysteries_solved) * 100) 
    : 0;
  const avgTime = profile.mysteries_solved > 0
    ? Math.round(profile.total_time_seconds / profile.mysteries_solved)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </Link>
          <Button variant="outline" onClick={signOut} className="btn-playful">
            Sign Out
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Header */}
        <div className="card-playful p-8 mb-8 text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 mb-4 bg-primary/10 rounded-full text-5xl">
            {profile.avatar_url || '🕵️'}
          </div>
          <h1 className="text-3xl font-fredoka font-bold mb-2">{profile.display_name}</h1>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-mystery-gold/10 rounded-full">
            <Award className="h-5 w-5 text-mystery-gold" />
            <span className="font-fredoka font-semibold text-mystery-gold">{profile.detective_rank}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Trophy className="h-6 w-6 text-mystery-gold" />}
            label="Mysteries Solved"
            value={profile.mysteries_solved}
          />
          <StatCard
            icon={<Target className="h-6 w-6 text-difficulty-easy" />}
            label="Accuracy"
            value={`${accuracy}%`}
          />
          <StatCard
            icon={<Clock className="h-6 w-6 text-category-science" />}
            label="Avg. Time"
            value={`${Math.floor(avgTime / 60)}:${(avgTime % 60).toString().padStart(2, '0')}`}
          />
          <StatCard
            icon={<Zap className="h-6 w-6 text-primary" />}
            label="Best Streak"
            value={profile.best_streak}
          />
        </div>

        {/* Badges Section */}
        <div className="card-playful p-6 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-xl font-fredoka font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">🏅</span> Badges
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {allBadges.map((badge) => {
              const isEarned = earnedBadgeIds.has(badge.id);
              return (
                <div
                  key={badge.id}
                  className={cn(
                    'text-center p-4 rounded-xl border-2 transition-all',
                    isEarned 
                      ? 'bg-primary/5 border-primary/20' 
                      : 'bg-muted/30 border-border opacity-50 grayscale'
                  )}
                >
                  <span className="text-3xl block mb-2">{badge.icon}</span>
                  <span className="text-sm font-medium block">{badge.name}</span>
                  <span className="text-xs text-muted-foreground">{badge.description}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Games */}
        <div className="card-playful p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-xl font-fredoka font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">📋</span> Recent Cases
          </h2>
          {recentGames.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No cases solved yet!</p>
              <Link to="/select">
                <Button className="mt-4 btn-playful mystery-gradient">Start Your First Case</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentGames.slice(0, 5).map((game) => (
                <div
                  key={game.id}
                  className={cn(
                    'flex items-center justify-between p-4 rounded-xl border',
                    game.is_correct ? 'bg-difficulty-easy/5 border-difficulty-easy/20' : 'bg-destructive/5 border-destructive/20'
                  )}
                >
                  <div>
                    <span className="font-medium">{game.mystery_id}</span>
                    <div className="text-sm text-muted-foreground">
                      {game.category} • {game.difficulty}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn(
                      'font-semibold',
                      game.is_correct ? 'text-difficulty-easy' : 'text-destructive'
                    )}>
                      {game.is_correct ? '✓ Solved' : '✗ Failed'}
                    </span>
                    <div className="text-sm text-muted-foreground">
                      {Math.floor(game.time_taken_seconds / 60)}:{(game.time_taken_seconds % 60).toString().padStart(2, '0')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link to="/select">
            <Button className="btn-playful mystery-gradient" size="lg">
              Solve More Mysteries
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

const StatCard = ({ icon, label, value }: StatCardProps) => (
  <div className="card-playful p-4 text-center">
    <div className="flex justify-center mb-2">{icon}</div>
    <div className="text-2xl font-fredoka font-bold">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

export default Profile;
