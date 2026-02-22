"use client"

import { useApp } from "@/lib/app-state"
import {
  Zap,
  TrendingUp,
  Target,
  Award,
  ChevronRight,
  BadgeCheck,
  Timer,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function HomeScreen() {
  const { user, setScreen } = useApp()
  const winRate = Math.round((user.wins / user.races) * 100)

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-12 pb-4">
        <div>
          <p className="text-sm text-muted-foreground">Hola de nuevo</p>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
            {user.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
          </div>
        </div>
        <button
          onClick={() => setScreen("profile")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground font-semibold"
          aria-label="Perfil"
        >
          {user.name.charAt(0)}
        </button>
      </header>

      <div className="flex flex-col gap-5 px-5">
        {/* Balance Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-5">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10" />
          <p className="text-sm text-muted-foreground">Saldo disponible</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            ${user.balance.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
          </p>
          <div className="mt-4 flex gap-2">
            <Button
              size="sm"
              onClick={() => setScreen("wallet")}
              className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Depositar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setScreen("wallet")}
              className="rounded-lg border-border text-foreground hover:bg-secondary"
            >
              Retirar
            </Button>
          </div>
        </div>

        {/* Level + XP */}
        <div className="rounded-2xl bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                <Award className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{user.level}</p>
                <p className="text-xs text-muted-foreground">
                  {user.xp.toLocaleString()} / {user.maxXp.toLocaleString()} XP
                </p>
              </div>
            </div>
            <button onClick={() => setScreen("rankings")} className="text-xs text-primary font-medium">
              Ver ranking
            </button>
          </div>
          <div className="mt-3 h-2 rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all"
              style={{ width: `${(user.xp / user.maxXp) * 100}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-card p-3 text-center">
            <Target className="mx-auto h-5 w-5 text-primary" />
            <p className="mt-2 text-lg font-bold text-foreground">{user.wins}</p>
            <p className="text-[11px] text-muted-foreground">Victorias</p>
          </div>
          <div className="rounded-xl bg-card p-3 text-center">
            <TrendingUp className="mx-auto h-5 w-5 text-accent" />
            <p className="mt-2 text-lg font-bold text-foreground">{winRate}%</p>
            <p className="text-[11px] text-muted-foreground">Tasa de victoria</p>
          </div>
          <div className="rounded-xl bg-card p-3 text-center">
            <Timer className="mx-auto h-5 w-5 text-chart-3" />
            <p className="mt-2 text-lg font-bold text-foreground">{user.avgPace}</p>
            <p className="text-[11px] text-muted-foreground">Ritmo prom.</p>
          </div>
        </div>

        {/* Quick Race CTA */}
        <button
          onClick={() => setScreen("compete")}
          className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 p-5 transition-transform active:scale-[0.98]"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20">
            <Zap className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 text-left">
            <p className="font-semibold text-foreground">Carrera rapida</p>
            <p className="text-xs text-muted-foreground">Encuentra un rival ahora</p>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </button>

        {/* Recent Races */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">Carreras recientes</h2>
          <div className="flex flex-col gap-2">
            {[
              { opponent: "Ana R.", result: "Victoria", amount: "+$50.00", time: "22:14", date: "Hoy" },
              { opponent: "Miguel P.", result: "Derrota", amount: "-$25.00", time: "23:02", date: "Ayer" },
              { opponent: "Laura S.", result: "Victoria", amount: "+$75.00", time: "21:48", date: "Hace 2 dias" },
            ].map((race, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-card p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
                    {race.opponent.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">vs {race.opponent}</p>
                    <p className="text-xs text-muted-foreground">{race.date} &middot; {race.time} min</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${race.result === "Victoria" ? "text-accent" : "text-destructive"}`}>
                    {race.amount}
                  </p>
                  <p className={`text-xs ${race.result === "Victoria" ? "text-accent" : "text-destructive"}`}>
                    {race.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
