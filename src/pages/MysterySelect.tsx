import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Sparkles } from 'lucide-react';
import { mysteries, Category, Difficulty, getCategoryLabel, getDifficultyLabel } from '@/data/mysteries';
import { cn } from '@/lib/utils';

const MysterySelect = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');

  const filteredMysteries = mysteries.filter(m => {
    if (selectedCategory !== 'all' && m.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'all' && m.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const categories: (Category | 'all')[] = ['all', 'crime', 'science', 'history', 'logic'];
  const difficulties: (Difficulty | 'all')[] = ['all', 'easy', 'medium', 'hard'];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-16">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-fredoka font-bold mb-2">
            Choose Your <span className="text-gradient">Mystery</span>
          </h1>
          <p className="text-muted-foreground">Select a case to investigate</p>
        </div>

        {/* Filters */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'btn-playful',
                    selectedCategory === cat && 'mystery-gradient'
                  )}
                >
                  {cat === 'all' ? '✨ All' : getCategoryLabel(cat as Category)}
                </Button>
              ))}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Difficulty</label>
            <div className="flex flex-wrap gap-2">
              {difficulties.map(diff => (
                <Button
                  key={diff}
                  variant={selectedDifficulty === diff ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={cn(
                    'btn-playful',
                    selectedDifficulty === diff && 'mystery-gradient'
                  )}
                >
                  {diff === 'all' ? 'All Levels' : getDifficultyLabel(diff as Difficulty)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Mystery Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {filteredMysteries.map((mystery, index) => (
            <div
              key={mystery.id}
              className="card-playful p-6 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => navigate(`/play/${mystery.id}`)}
            >
              {/* Category & Difficulty Badges */}
              <div className="flex items-center gap-2 mb-3">
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  mystery.category === 'crime' && 'bg-category-crime/10 text-category-crime',
                  mystery.category === 'science' && 'bg-category-science/10 text-category-science',
                  mystery.category === 'history' && 'bg-category-history/10 text-category-history',
                  mystery.category === 'logic' && 'bg-category-logic/10 text-category-logic'
                )}>
                  {getCategoryLabel(mystery.category)}
                </span>
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  mystery.difficulty === 'easy' && 'bg-difficulty-easy/10 text-difficulty-easy',
                  mystery.difficulty === 'medium' && 'bg-difficulty-medium/10 text-difficulty-medium',
                  mystery.difficulty === 'hard' && 'bg-difficulty-hard/10 text-difficulty-hard'
                )}>
                  {getDifficultyLabel(mystery.difficulty)}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-fredoka font-semibold mb-2">{mystery.title}</h3>

              {/* Preview */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {mystery.scenario}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center text-muted-foreground text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  {Math.floor(mystery.timeLimit / 60)} min
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Sparkles className="h-4 w-4 mr-1" />
                  {mystery.clues.length} clues
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMysteries.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">No mysteries match your filters.</p>
            <p className="text-sm">Try adjusting your selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MysterySelect;
