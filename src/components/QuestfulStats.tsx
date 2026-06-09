import { motion } from 'framer-motion'
import { Trophy, Zap, Target, TrendingUp } from 'lucide-react'

interface QuestfulStatsProps {
  level: number
  xp: number
  xpToNext: number
  streak: number
  completedToday: number
}

export function QuestfulStats({
  level,
  xp,
  xpToNext,
  streak,
  completedToday,
}: QuestfulStatsProps) {
  const xpProgress = (xp / xpToNext) * 100

  return (
    <div className="glass rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
          <Trophy className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Questful Living
          </h3>
          <p className="text-xs text-foreground-muted">
            Gamify your growth journey
          </p>
        </div>
      </div>

      {/* Level & XP */}
      <div className="mb-6">
        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-xs text-foreground-muted mb-1">Current Level</p>
            <p className="font-display text-4xl text-primary">{level}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-foreground-muted mb-1">XP Progress</p>
            <p className="font-body text-lg text-foreground">
              <span className="text-accent">{xp.toLocaleString()}</span>
              <span className="text-foreground-muted"> / {xpToNext.toLocaleString()}</span>
            </p>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="h-3 bg-surface-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 rounded-xl bg-surface-elevated">
          <Zap className="w-5 h-5 text-primary mx-auto mb-2" />
          <p className="font-display text-xl text-foreground">{streak}</p>
          <p className="text-xs text-foreground-muted">Day Streak</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-surface-elevated">
          <Target className="w-5 h-5 text-accent mx-auto mb-2" />
          <p className="font-display text-xl text-foreground">{completedToday}</p>
          <p className="text-xs text-foreground-muted">Today</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-surface-elevated">
          <TrendingUp className="w-5 h-5 text-green-500 mx-auto mb-2" />
          <p className="font-display text-xl text-foreground">+12%</p>
          <p className="text-xs text-foreground-muted">This Week</p>
        </div>
      </div>

      {/* CTA */}
      <a
        href="/questful/"
        className="mt-6 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/30 flex items-center justify-center gap-2 text-foreground hover:from-accent/30 hover:to-primary/30 transition-colors"
      >
        <Trophy className="w-4 h-4 text-accent" />
        <span className="text-sm font-medium">View All Quests</span>
      </a>
    </div>
  )
}
