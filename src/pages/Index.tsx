import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, Brain, Users, Trophy, User, LogIn } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const Index = () => {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav Header */}
      <header className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🕵️</span>
          <span className="font-fredoka font-bold text-lg hidden sm:inline">Mystery Box</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link to="/leaderboard">
            <Button variant="ghost" size="sm" className="gap-2">
              <Trophy className="h-4 w-4" />
              <span className="hidden sm:inline">Leaderboard</span>
            </Button>
          </Link>
          {!loading && (
            user ? (
              <Link to="/profile">
                <Button variant="outline" size="sm" className="btn-playful gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Profile</span>
                </Button>
              </Link>
            ) : (
              <Link to="/auth">
                <Button variant="outline" size="sm" className="btn-playful gap-2">
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Button>
              </Link>
            )
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-mystery-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="container relative mx-auto px-4 py-12 md:py-20">
          {/* Logo & Title */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-primary/10 rounded-3xl mystery-box-shadow animate-bounce-subtle">
              <span className="text-5xl">🕵️</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-fredoka font-bold mb-4">
              <span className="text-gradient">Mystery Box</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-nunito max-w-2xl mx-auto">
              Everyone is a detective. Solve thrilling mysteries in just 5 minutes!
            </p>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/select">
              <Button 
                size="lg" 
                className="btn-playful text-lg px-8 py-6 mystery-gradient text-primary-foreground hover:opacity-90"
              >
                <Search className="mr-2 h-5 w-5" />
                Start Investigating
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <FeatureCard
              icon={<Brain className="h-8 w-8 text-primary" />}
              title="Sharpen Your Mind"
              description="Exercise critical thinking and deductive reasoning with every case"
              delay="0.3s"
            />
            <FeatureCard
              icon={<Trophy className="h-8 w-8 text-mystery-gold" />}
              title="Beat the Clock"
              description="Race against a 5-minute timer to crack each mystery"
              delay="0.4s"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8 text-accent" />}
              title="Learn Something New"
              description="Discover fascinating facts about crime, science, history & logic"
              delay="0.5s"
            />
          </div>
        </div>
      </div>

      {/* Categories Preview */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-fredoka font-bold text-center mb-8">
          Choose Your Mystery
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <CategoryPreview emoji="🔍" label="Crime" color="bg-category-crime/10 border-category-crime/30" />
          <CategoryPreview emoji="🔬" label="Science" color="bg-category-science/10 border-category-science/30" />
          <CategoryPreview emoji="📜" label="History" color="bg-category-history/10 border-category-history/30" />
          <CategoryPreview emoji="🧩" label="Logic" color="bg-category-logic/10 border-category-logic/30" />
        </div>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-muted-foreground">
        <p className="font-nunito">Made with 🔍 for curious minds everywhere</p>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}

const FeatureCard = ({ icon, title, description, delay }: FeatureCardProps) => (
  <div 
    className="card-playful p-6 text-center animate-slide-up"
    style={{ animationDelay: delay }}
  >
    <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-secondary rounded-2xl">
      {icon}
    </div>
    <h3 className="text-lg font-fredoka font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{description}</p>
  </div>
);

interface CategoryPreviewProps {
  emoji: string;
  label: string;
  color: string;
}

const CategoryPreview = ({ emoji, label, color }: CategoryPreviewProps) => (
  <Link to="/select">
    <div className={`card-playful p-4 text-center border-2 ${color} cursor-pointer`}>
      <span className="text-3xl mb-2 block">{emoji}</span>
      <span className="font-fredoka font-medium">{label}</span>
    </div>
  </Link>
);

export default Index;
