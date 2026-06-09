import { motion } from 'framer-motion'
import { Brain, Dumbbell, Leaf, PenTool, Flame } from 'lucide-react'
import { PillarCard } from '../components/PillarCard'
import { QuestfulStats } from '../components/QuestfulStats'

const pillars = [
  {
    title: 'Zen ToT',
    subtitle: 'MIND',
    description: 'Capture thoughts, build knowledge, and organize your ideas with AI-powered note-taking and tree of thought methodology.',
    icon: Brain,
    color: 'mind',
    gradient: 'bg-gradient-to-br from-mind/10 to-transparent',
    href: '/zen-tot/',
    stats: [
      { label: 'Notes', value: '47' },
      { label: 'Ideas', value: '156' },
    ],
  },
  {
    title: 'Forge Fit',
    subtitle: 'BODY',
    description: 'Track workouts, monitor progress, and build your ideal physique with intelligent fitness tracking and guidance.',
    icon: Dumbbell,
    color: 'body',
    gradient: 'bg-gradient-to-br from-body/10 to-transparent',
    href: '/forge-fit/',
    stats: [
      { label: 'Workouts', value: '23' },
      { label: 'Streak', value: '7 days' },
    ],
  },
  {
    title: 'Zen Reset',
    subtitle: 'SPIRIT',
    description: 'Find calm through guided meditation, breathing exercises, and mindfulness practices for inner peace.',
    icon: Leaf,
    color: 'spirit',
    gradient: 'bg-gradient-to-br from-spirit/10 to-transparent',
    href: '/zen-reset/',
    stats: [
      { label: 'Sessions', value: '89' },
      { label: 'Minutes', value: '1.2k' },
    ],
  },
  {
    title: 'FineLine',
    subtitle: 'REFLECT',
    description: 'Journal your journey, track your moods, and gain insights into your personal growth over time.',
    icon: PenTool,
    color: 'reflect',
    gradient: 'bg-gradient-to-br from-reflect/10 to-transparent',
    href: '/fineline/',
    stats: [
      { label: 'Entries', value: '112' },
      { label: 'Reflections', value: '34' },
    ],
  },
]

export function Hub() {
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

        {/* Main Content Grid */}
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
                <PillarCard {...pillar} />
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
              level={7}
              xp={2450}
              xpToNext={3000}
              streak={14}
              completedToday={5}
            />

            {/* Daily Focus */}
            <div className="mt-6 glass rounded-2xl p-6">
              <h4 className="font-display text-lg font-semibold text-foreground mb-4">
                Today's Focus
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated border border-surface-border">
                  <div className="w-8 h-8 rounded-lg bg-mind/20 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-mind" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">Morning reflection</p>
                    <p className="text-xs text-foreground-muted">+50 XP</p>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-primary" />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated border border-surface-border">
                  <div className="w-8 h-8 rounded-lg bg-body/20 flex items-center justify-center">
                    <Dumbbell className="w-4 h-4 text-body" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">Complete workout</p>
                    <p className="text-xs text-foreground-muted">+100 XP</p>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-primary" />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated border border-surface-border opacity-60">
                  <div className="w-8 h-8 rounded-lg bg-spirit/20 flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-spirit" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground line-through">10min meditation</p>
                    <p className="text-xs text-foreground-muted">+30 XP</p>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <svg className="w-3 h-3 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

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
