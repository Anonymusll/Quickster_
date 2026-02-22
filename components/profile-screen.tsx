"use client"

import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import {
  BadgeCheck,
  Award,
  Scale,
  Ruler,
  Calendar,
  Target,
  TrendingUp,
  Timer,
  ChevronRight,
  Settings,
  HelpCircle,
  FileText,
  LogOut,
  Crown,
} from "lucide-react"

export function ProfileScreen() {
  const { user, setScreen } = useApp()
  const winRate = Math.round((user.wins / user.races) * 100)

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <header className="px-5 pt-12 pb-2">
        <h1 className="text-2xl font-bold text-foreground">Perfil</h1>
      </header>

      <div className="flex flex-col gap-5 px-5">
        {/* Profile card */}
        <div className="flex flex-col items-center rounded-2xl bg-card p-6">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              {user.name.charAt(0)}
            </div>
            {user.verified && (
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <BadgeCheck className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
          </div>
          <h2 className="mt-3 text-lg font-bold text-foreground">{user.name}</h2>
          <div className="mt-1 flex items-center gap-2">
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              {user.level}
            </span>
            <span className="text-xs text-muted-foreground">#{user.ranking}</span>
          </div>

          {/* XP Bar */}
          <div className="mt-4 w-full">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>{user.xp.toLocaleString()} XP</span>
              <span>{user.maxXp.toLocaleString()} XP</span>
            </div>
            <div className="h-2 rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                style={{ width: `${(user.xp / user.maxXp) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-card p-3">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Victorias</span>
            </div>
            <p className="mt-2 text-xl font-bold text-foreground">{user.wins}</p>
          </div>
          <div className="rounded-xl bg-card p-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Tasa</span>
            </div>
            <p className="mt-2 text-xl font-bold text-foreground">{winRate}%</p>
          </div>
          <div className="rounded-xl bg-card p-3">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-chart-3" />
              <span className="text-xs text-muted-foreground">Ritmo prom.</span>
            </div>
            <p className="mt-2 text-xl font-bold text-foreground">{user.avgPace}</p>
          </div>
          <div className="rounded-xl bg-card p-3">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-chart-4" />
              <span className="text-xs text-muted-foreground">Carreras</span>
            </div>
            <p className="mt-2 text-xl font-bold text-foreground">{user.races}</p>
          </div>
        </div>

        {/* Physical data */}
        <div className="rounded-2xl bg-card p-4">
          <p className="mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Datos fisicos
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Peso</span>
              </div>
              <span className="text-sm font-medium text-foreground">{user.weight} kg</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Altura</span>
              </div>
              <span className="text-sm font-medium text-foreground">{user.height} cm</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Edad</span>
              </div>
              <span className="text-sm font-medium text-foreground">{user.age} anos</span>
            </div>
          </div>
        </div>

        {/* Premium CTA */}
        <button
          onClick={() => setScreen("premium")}
          className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-chart-4/10 to-chart-3/10 p-4 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-4/20">
            <Crown className="h-5 w-5 text-chart-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Hazte Premium</p>
            <p className="text-xs text-muted-foreground">Menores comisiones y mas beneficios</p>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Menu items */}
        <div className="flex flex-col gap-1">
          {[
            { icon: Settings, label: "Configuracion" },
            { icon: HelpCircle, label: "Ayuda y soporte" },
            { icon: FileText, label: "Reglas y terminos" },
          ].map((item, i) => (
            <button
              key={i}
              className="flex items-center gap-3 rounded-xl p-3 text-left hover:bg-card transition-colors"
            >
              <item.icon className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1 text-sm text-foreground">{item.label}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
          <button className="flex items-center gap-3 rounded-xl p-3 text-left hover:bg-card transition-colors">
            <LogOut className="h-5 w-5 text-destructive" />
            <span className="text-sm text-destructive">Cerrar sesion</span>
          </button>
        </div>
      </div>
    </div>
  )
}
