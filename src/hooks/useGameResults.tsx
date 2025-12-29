import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface GameResult {
  id: string;
  user_id: string;
  mystery_id: string;
  category: string;
  difficulty: string;
  is_correct: boolean;
  time_taken_seconds: number;
  played_at: string;
}

interface SaveGameResultParams {
  mystery_id: string;
  category: string;
  difficulty: string;
  is_correct: boolean;
  time_taken_seconds: number;
}

export const useSaveGameResult = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (params: SaveGameResultParams) => {
      if (!user) throw new Error('Not authenticated');
      
      // Save game result
      const { error: resultError } = await supabase
        .from('game_results')
        .insert({
          user_id: user.id,
          ...params
        });
      
      if (resultError) throw resultError;

      // Update profile stats
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (profile) {
        const newMysteriesSolved = profile.mysteries_solved + 1;
        const newCorrectAnswers = profile.correct_answers + (params.is_correct ? 1 : 0);
        const newTotalTime = profile.total_time_seconds + params.time_taken_seconds;
        const newStreak = params.is_correct ? profile.current_streak + 1 : 0;
        const newBestStreak = Math.max(profile.best_streak, newStreak);

        // Calculate detective rank
        let rank = 'Rookie';
        if (newMysteriesSolved >= 100) rank = 'Master Detective';
        else if (newMysteriesSolved >= 50) rank = 'Expert Detective';
        else if (newMysteriesSolved >= 25) rank = 'Senior Detective';
        else if (newMysteriesSolved >= 10) rank = 'Detective';
        else if (newMysteriesSolved >= 5) rank = 'Junior Detective';

        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            mysteries_solved: newMysteriesSolved,
            correct_answers: newCorrectAnswers,
            total_time_seconds: newTotalTime,
            current_streak: newStreak,
            best_streak: newBestStreak,
            detective_rank: rank
          })
          .eq('user_id', user.id);

        if (updateError) throw updateError;

        // Check for new badges
        await checkAndAwardBadges(user.id, {
          mysteries_solved: newMysteriesSolved,
          correct_answers: newCorrectAnswers,
          streak: newStreak,
          fast_solve: params.is_correct && params.time_taken_seconds < 60 ? params.time_taken_seconds : null
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['user-badges'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    }
  });
};

async function checkAndAwardBadges(userId: string, stats: {
  mysteries_solved: number;
  correct_answers: number;
  streak: number;
  fast_solve: number | null;
}) {
  // Get all badges and user's earned badges
  const [{ data: allBadges }, { data: earnedBadges }] = await Promise.all([
    supabase.from('badges').select('*'),
    supabase.from('user_badges').select('badge_id').eq('user_id', userId)
  ]);

  if (!allBadges) return;

  const earnedBadgeIds = new Set((earnedBadges || []).map(b => b.badge_id));
  const badgesToAward: string[] = [];

  for (const badge of allBadges) {
    if (earnedBadgeIds.has(badge.id)) continue;

    let shouldAward = false;
    
    switch (badge.requirement_type) {
      case 'mysteries_solved':
        shouldAward = stats.mysteries_solved >= badge.requirement_value;
        break;
      case 'correct_answers':
        shouldAward = stats.correct_answers >= badge.requirement_value;
        break;
      case 'streak':
        shouldAward = stats.streak >= badge.requirement_value;
        break;
      case 'fast_solve':
        shouldAward = stats.fast_solve !== null && stats.fast_solve <= badge.requirement_value;
        break;
    }

    if (shouldAward) {
      badgesToAward.push(badge.id);
    }
  }

  if (badgesToAward.length > 0) {
    await supabase.from('user_badges').insert(
      badgesToAward.map(badgeId => ({
        user_id: userId,
        badge_id: badgeId
      }))
    );
  }
}

export const useLeaderboard = (type: 'weekly' | 'all_time' = 'all_time') => {
  return useQuery({
    queryKey: ['leaderboard', type],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, avatar_url, detective_rank, mysteries_solved, correct_answers, best_streak')
        .order('correct_answers', { ascending: false })
        .limit(50);
      
      if (error) throw error;
      return data;
    }
  });
};

export const useMyGameResults = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['my-game-results', user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('game_results')
        .select('*')
        .eq('user_id', user.id)
        .order('played_at', { ascending: false })
        .limit(20);
      
      if (error) throw error;
      return data as GameResult[];
    },
    enabled: !!user
  });
};
