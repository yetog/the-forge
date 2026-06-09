import { useState, useEffect } from 'react';
import { questfulApi, ForgeStats, DailyQuestsResponse } from '../services/questfulApi';

export function useForgeStats() {
  const [stats, setStats] = useState<ForgeStats | null>(null);
  const [dailyQuests, setDailyQuests] = useState<DailyQuestsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, questsData] = await Promise.all([
        questfulApi.getStats(),
        questfulApi.getDailyQuests(),
      ]);
      setStats(statsData);
      setDailyQuests(questsData);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return { stats, dailyQuests, loading, error, refresh: fetchData };
}
