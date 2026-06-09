import { Brain, Dumbbell, Leaf, PenTool, LucideIcon } from 'lucide-react'
import { DailyQuest } from '../services/questfulApi'

const appIcons: Record<string, { icon: LucideIcon; color: string }> = {
  'zen-tot': { icon: Brain, color: 'mind' },
  'forge-fit': { icon: Dumbbell, color: 'body' },
  'zen-reset': { icon: Leaf, color: 'spirit' },
  'fineline': { icon: PenTool, color: 'reflect' },
}

interface DailyQuestsProps {
  quests: DailyQuest[]
}

export function DailyQuests({ quests }: DailyQuestsProps) {
  return (
    <div className="glass rounded-2xl p-6">
      <h4 className="font-display text-lg font-semibold text-foreground mb-4">
        Today's Focus
      </h4>
      <div className="space-y-3">
        {quests.map((quest) => {
          const appInfo = appIcons[quest.app] || { icon: Brain, color: 'primary' }
          const Icon = appInfo.icon

          return (
            <div
              key={quest.id}
              className={`flex items-center gap-3 p-3 rounded-xl bg-surface-elevated border border-surface-border ${
                quest.completed ? 'opacity-60' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-lg bg-${appInfo.color}/20 flex items-center justify-center`}>
                <Icon className={`w-4 h-4 text-${appInfo.color}`} />
              </div>
              <div className="flex-1">
                <p className={`text-sm text-foreground ${quest.completed ? 'line-through' : ''}`}>
                  {quest.title}
                </p>
                <p className="text-xs text-foreground-muted">+{quest.xp_reward} XP</p>
              </div>
              {quest.completed ? (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-background"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-primary" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
