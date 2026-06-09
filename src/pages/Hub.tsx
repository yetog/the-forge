import { motion } from 'framer-motion'
import { Brain, Dumbbell, Leaf, PenTool, Flame, Loader2 } from 'lucide-react'
import { PillarCard } from '../components/PillarCard'
import { QuestfulStats } from '../components/QuestfulStats'
import { DailyQuests } from '../components/DailyQuests'
import { useForgeStats } from '../hooks/useForgeStats'

const pillars = [
  {
    title: 'Zen ToT',
    subtitle: 'MIND',
    appKey: 'zen-tot',
    description: 'Capture thoughts, build knowledge, and organize your ideas with AI-powered note-taking and tree of thought methodology.',
    icon: Brain,
    color: 'mind',
    gradient: 'bg-gradient-to-br from-mind/10 to-transparent',
    href: '/zen-tot/',
  },
  {
    title: 'Forge Fit',
    subtitle: 'BODY',
    appKey: 'forge-fit',
    description: 'Track workouts, monitor progress, and build your ideal physique with intelligent fitness tracking and guidance.',
    icon: Dumbbell,
    color: 'body',
    gradient: 'bg-gradient-to-br from-body/10 to-transparent',
    href: '/forge-fit/',
  },
  {
    title: 'Zen Reset',
    subtitle: 'SPIRIT',
    appKey: 'zen-reset',
    description: 'Find calm through guided meditation, breathing exercises, and mindfulness practices for inner peace.',
    icon: Leaf,
    color: 'spirit',
    gradient: 'bg-gradient-to-br from-spirit/10 to-transparent',
    href: '/zen-reset/',
  },
  {
    title: 'FineLine',
    subtitle: 'REFLECT',
    appKey: 'fineline',
    description: 'Journal your journey, track your moods, and gain insights into your personal growth over time.',
    icon: PenTool,
    color: 'reflect',
    gradient: 'bg-gradient-to-br from-reflect/10 to-transparent',
    href: '/fineline/',
  },
]

export function Hub() {
  const { stats, dailyQuests, loading, error } = useForgeStats()

  // Build pillar stats from API data
  const getPillarStats = (appKey: string) => {
    const appStats = stats?.app_summaries?.[appKey]
    if (!appStats) return undefined
    return [
      { label: 'Events', value: appStats.events.toString() },
      { label: 'XP', value: appStats.xp.toLocaleString() },
    ]
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated Logo */}
          <motion.div
            className="relative w-24 h-24 mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-20 blur-2xl animate-pulse" />
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center shadow-gold-lg">
              <Flame className="w-12 h-12 text-background" />
            </div>
          </motion.div>

          <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4 tracking-wide">
            THE <span className="text-primary">FORGE</span>
          </h1>
          <p className="text-foreground-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Your personal growth hub. Shape your{' '}
            <span className="text-mind">mind</span>,{' '}
            <span className="text-body">body</span>,{' '}
            <span className="text-spirit">spirit</span>, and{' '}
            <span className="text-reflect">self-awareness</span>{' '}
            through integrated tools designed for continuous improvement.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-8 text-foreground-muted">
            <p>Unable to load stats. Please try again later.</p>
          </div>
        )}

        {/* Main Content Grid */}
        {!loading && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pillar Cards */}
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                >
                  <PillarCard
                    {...pillar}
                    stats={getPillarStats(pillar.appKey)}
                  />
                </motion.div>
              ))}
            </div>

            {/* Sidebar - Questful Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <QuestfulStats
                level={stats?.level ?? 1}
                xp={stats?.total_xp ?? 0}
                xpToNext={stats?.xp_to_next ?? 100}
                streak={stats?.streak_days ?? 0}
                completedToday={stats?.completed_today ?? 0}
              />

              {/* Daily Quests */}
              {dailyQuests && (
                <div className="mt-6">
                  <DailyQuests quests={dailyQuests.quests} />
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* Bottom Quote */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="inline-block px-8 py-4 rounded-xl bg-surface border border-surface-border">
            <p className="font-display text-lg text-foreground-muted italic">
              "We are what we repeatedly do. Excellence, then, is not an act, but a habit."
            </p>
            <p className="text-sm text-primary mt-2">— Aristotle</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
