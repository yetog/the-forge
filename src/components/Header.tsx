import { Flame } from 'lucide-react'

interface HeaderProps {
  level?: number
  xp?: number
}

export function Header({ level = 1, xp = 0 }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/the-forge/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-shadow">
                <Flame className="w-6 h-6 text-background" />
              </div>
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-xl group-hover:bg-primary/30 transition-colors" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-foreground tracking-wider">
                THE FORGE
              </h1>
              <p className="text-xs text-foreground-muted tracking-widest uppercase">
                by SLAM OG
              </p>
            </div>
          </a>

          {/* Quest Stats Preview */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated border border-surface-border">
              <span className="text-xs text-foreground-muted">Level</span>
              <span className="font-display text-lg text-primary">{level}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated border border-surface-border">
              <span className="text-xs text-foreground-muted">XP</span>
              <span className="font-display text-lg text-accent">{xp.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
