import { motion } from 'framer-motion'
import { LucideIcon, ExternalLink } from 'lucide-react'

interface PillarCardProps {
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  color: string
  gradient: string
  href: string
  stats?: {
    label: string
    value: string
  }[]
}

export function PillarCard({
  title,
  subtitle,
  description,
  icon: Icon,
  color,
  gradient,
  href,
  stats,
}: PillarCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block"
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Card */}
      <div className={`relative overflow-hidden rounded-2xl bg-surface border border-surface-border p-6 h-full transition-all duration-300 group-hover:border-${color}/50`}>
        {/* Gradient overlay */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${gradient}`} />

        {/* Glow effect */}
        <div className={`absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl ${gradient}`} />

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className={`w-14 h-14 rounded-xl bg-${color}/20 flex items-center justify-center`}>
              <Icon className={`w-7 h-7 text-${color}`} />
            </div>
            <ExternalLink className="w-5 h-5 text-foreground-muted opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Title */}
          <div className="mb-3">
            <p className={`text-sm font-medium text-${color} mb-1`}>{subtitle}</p>
            <h3 className="font-display text-2xl font-semibold text-foreground">
              {title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-foreground-muted text-sm leading-relaxed mb-4">
            {description}
          </p>

          {/* Stats */}
          {stats && (
            <div className="flex gap-4 pt-4 border-t border-surface-border">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-xs text-foreground-muted">{stat.label}</p>
                  <p className={`font-display text-lg text-${color}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.a>
  )
}
