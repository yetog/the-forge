/**
 * Questful Living API Service
 * Fetches gamification data for The Forge Hub
 */

import { getForgeUserId } from './forgeUser';

const API_BASE = '/questful/api/api';

const getUserIdParam = () => `user_id=${encodeURIComponent(getForgeUserId())}`;

export interface ForgeStats {
  user_id: string;
  level: number;
  total_xp: number;
  xp_to_next: number;
  progress_percent: number;
  streak_days: number;
  completed_today: number;
  app_summaries: {
    [key: string]: {
      events: number;
      xp: number;
    };
  };
}

export interface DailyQuest {
  id: string;
  app: string;
  action: string;
  title: string;
  description: string;
  xp_reward: number;
  completed: boolean;
  completed_at?: string;
}

export interface DailyQuestsResponse {
  date: string;
  quests: DailyQuest[];
  completed_count: number;
  total_xp_earned: number;
}

export interface UserProfile {
  user_id: string;
  total_xp: number;
  level: number;
  xp_in_level: number;
  xp_for_next_level: number;
  progress_percent: number;
  streak_days: number;
  last_active: string;
  created_at: string;
  app_stats: {
    [key: string]: {
      events: number;
      xp: number;
    };
  };
}

class QuestfulApi {
  async getStats(): Promise<ForgeStats | null> {
    try {
      const response = await fetch(`${API_BASE}/stats?${getUserIdParam()}`);
      if (!response.ok) throw new Error('Failed to fetch stats');
      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      return null;
    }
  }

  async getProfile(): Promise<UserProfile | null> {
    try {
      const response = await fetch(`${API_BASE}/profile?${getUserIdParam()}`);
      if (!response.ok) throw new Error('Failed to fetch profile');
      return await response.json();
    } catch (error) {
      console.error('Error fetching profile:', error);
      return null;
    }
  }

  async getDailyQuests(): Promise<DailyQuestsResponse | null> {
    try {
      const response = await fetch(`${API_BASE}/daily?${getUserIdParam()}`);
      if (!response.ok) throw new Error('Failed to fetch daily quests');
      return await response.json();
    } catch (error) {
      console.error('Error fetching daily quests:', error);
      return null;
    }
  }

  async recordEvent(app: string, action: string, metadata?: Record<string, unknown>) {
    try {
      const response = await fetch(`${API_BASE}/xp/event?${getUserIdParam()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ app, action, metadata }),
      });
      if (!response.ok) throw new Error('Failed to record event');
      return await response.json();
    } catch (error) {
      console.error('Error recording event:', error);
      return null;
    }
  }
}

export const questfulApi = new QuestfulApi();
