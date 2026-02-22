"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-state"
import {
  Trophy,
  Medal,
  Crown,
  Star,
  Flame,
  Lock,
  ChevronRight,
  Award,
  Zap,
  Target,
} from "lucide-react"

const leaderboard = [
  { rank: 1, name: "Sofia V.", level: "Elite", wins: 89, pace: "3:52", xp: 12400 },
  { rank: 2, name: "Diego A.", level: "Elite", wins: 82, pace: "3:58", xp: 11800 },
  { rank: 3, name: "Maria L.", level: "Avanzado", wins: 71, pace: "4:05", xp: 9200 },
  { rank: 4, name: "Juan C.", level: "Avanzado", wins: 65, pace: "4:12", xp: 8500 },
  { rank: 5, name: "Ana R.", level: "Intermedio", wins: 52, pace: "4:22", xp: 6800 },
  { rank: 6, name: "Pedro M.", level: "Intermedio", wins: 48, pace: "4:28", xp: 6100 },
  { rank: 7, name: "Laura K.", level: "Intermedio", wins: 41, pace: "4:35", xp: 5200 },
]

const levels = [
  { name: "Principiante", icon: Star, color: "text-muted-foreground", bg: "bg-muted", range: "0 - 1,000 XP", locked: false },
  { name: "Intermedio", icon: Flame, color: "text-primary", bg: "bg-primary/10", range: "1,000 - 5,000 XP", locked: false },
  { name: "Avanzado", icon: Award, color: "text-chart-3", bg: "bg-chart-3/10", range: "5,000 - 10,000 XP", locked: false },
  { name: "Elite", icon: Crown, color: "text-chart-4", bg: "bg-chart-4/10", range: "10,000+ XP", locked: true },
]

const achievements = [
  { name: "Primera victoria", desc: "Gana tu primera carrera", icon: Trophy, earned: true },
  { name: "Racha de 5", desc: "Gana 5 carreras seguidas", icon: Flame, earned: true },
  { name: "Velocista", desc: "Ritmo menor a 4:00 min/km", icon: Zap, earned: false },
  { name: "Veterano", desc: "Completa 50 carreras", icon: Target, earned: false },
]

export function RankingsScreen() {
  const { user, setScreen } = useApp()
  const [tab, setTab] = useState<"leaderboard" | "levels" | "achievements">("leaderboard")

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <header className="px-5 pt-12 pb-2">
        <h1 className="text-2xl font-bold text-foreground">Ranking</h1>
        <p className="text-sm text-muted-foreground">Tu posicion: #{user.ranking}</p>
      </header>

      {/* Your rank card */}
      <div className="mx-5 mt-3 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-lg font-bold text-primary">
            {user.ranking}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.level} &middot; {user.wins} victorias</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-primary">{user.xp.toLocaleString()} XP</p>
            <p className="text-[10px] text-muted-foreground">Ritmo: {user.avgPace}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 px-5 mt-5">
        {(["leaderboard", "levels", "achievements"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-xs font-medium transition-colors ${
              tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "leaderboard" ? "Tabla" : t === "levels" ? "Niveles" : "Logros"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 px-5 mt-4">
        {tab === "leaderboard" && leaderboard.map((player) => (
          <div
            key={player.rank}
            className={`flex items-center justify-between rounded-xl p-3 ${
              player.rank <= 3 ? "bg-card" : "bg-card/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold ${
                player.rank === 1 ? "bg-chart-4/10 text-chart-4" :
                player.rank === 2 ? "bg-muted-foreground/10 text-muted-foreground" :
                player.rank === 3 ? "bg-chart-3/10 text-chart-3" :
                "bg-secondary text-muted-foreground"
              }`}>
                {player.rank <= 3 ? (
                  player.rank === 1 ? <Crown className="h-4 w-4" /> :
                  <Medal className="h-4 w-4" />
                ) : player.rank}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{player.name}</p>
                <p className="text-[11px] text-muted-foreground">{player.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{player.xp.toLocaleString()} XP</p>
              <p className="text-[10px] text-muted-foreground">{player.wins} victorias</p>
            </div>
          </div>
        ))}

        {tab === "levels" && levels.map((level, i) => (
          <button
            key={i}
            onClick={() => level.name === "Elite" && setScreen("premium")}
            className="flex items-center gap-3 rounded-xl bg-card p-4 text-left"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${level.bg}`}>
              <level.icon className={`h-5 w-5 ${level.color}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{level.name}</p>
              <p className="text-xs text-muted-foreground">{level.range}</p>
            </div>
            {level.locked ? (
              <Lock className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        ))}

        {tab === "achievements" && achievements.map((ach, i) => (
          <div key={i} className={`flex items-center gap-3 rounded-xl p-4 ${ach.earned ? "bg-card" : "bg-card/40"}`}>
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              ach.earned ? "bg-accent/10" : "bg-secondary"
            }`}>
              <ach.icon className={`h-5 w-5 ${ach.earned ? "text-accent" : "text-muted-foreground"}`} />
            </div>
            <div className="flex-1">
              <p className={`text-sm font-medium ${ach.earned ? "text-foreground" : "text-muted-foreground"}`}>
                {ach.name}
              </p>
              <p className="text-xs text-muted-foreground">{ach.desc}</p>
            </div>
            {ach.earned && (
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                Obtenido
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
