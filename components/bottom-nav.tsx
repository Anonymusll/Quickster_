"use client"

import { Home, Swords, Wallet, Trophy, User } from "lucide-react"
import { useApp, type Screen } from "@/lib/app-state"

const navItems: { label: string; icon: typeof Home; screen: Screen }[] = [
  { label: "Inicio", icon: Home, screen: "home" },
  { label: "Competir", icon: Swords, screen: "compete" },
  { label: "Billetera", icon: Wallet, screen: "wallet" },
  { label: "Ranking", icon: Trophy, screen: "rankings" },
  { label: "Perfil", icon: User, screen: "profile" },
]

export function BottomNav() {
  const { screen, setScreen } = useApp()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl" role="navigation" aria-label="Navegacion principal">
      <div className="mx-auto flex max-w-md items-center justify-around py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {navItems.map((item) => {
          const isActive = screen === item.screen
          return (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "drop-shadow-[0_0_6px_var(--primary)]" : ""}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
