"use client"

import { useState, useEffect } from "react"
import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Scale,
  Ruler,
  Award,
  Activity,
  Loader2,
  CheckCircle2,
  Swords,
} from "lucide-react"

export function MatchmakingScreen() {
  const { user, setScreen } = useApp()
  const [phase, setPhase] = useState<"searching" | "found" | "ready">("searching")

  const opponent = {
    name: "Ana R.",
    level: "Intermedio",
    weight: 65,
    height: 170,
    wins: 19,
    races: 31,
    avgPace: "4:45",
  }

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("found"), 2500)
    const t2 = setTimeout(() => setPhase("ready"), 4000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === "searching") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        </div>
        <h2 className="mt-8 text-xl font-bold text-foreground">Buscando rival...</h2>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          Emparejando con un corredor de tu nivel
        </p>
        <Button
          variant="outline"
          onClick={() => setScreen("compete")}
          className="mt-8 border-border text-foreground hover:bg-secondary"
        >
          Cancelar
        </Button>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background pb-8">
      <header className="px-5 pt-12 pb-2 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1">
          <Shield className="h-3.5 w-3.5 text-accent" />
          <span className="text-xs font-medium text-accent">Emparejamiento justo</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-foreground">Rival encontrado</h1>
      </header>

      <div className="flex flex-1 flex-col gap-6 px-5 pt-4">
        {/* VS Card */}
        <div className="flex items-center justify-center gap-4">
          {/* You */}
          <div className="flex flex-1 flex-col items-center gap-2 rounded-2xl bg-card p-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              {user.name.charAt(0)}
            </div>
            <p className="text-sm font-semibold text-foreground">{user.name}</p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
              {user.level}
            </span>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <Swords className="h-6 w-6 text-destructive" />
          </div>

          {/* Opponent */}
          <div className="flex flex-1 flex-col items-center gap-2 rounded-2xl bg-card p-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chart-3/10 text-lg font-bold text-chart-3">
              {opponent.name.charAt(0)}
            </div>
            <p className="text-sm font-semibold text-foreground">{opponent.name}</p>
            <span className="rounded-full bg-chart-3/10 px-2 py-0.5 text-[10px] font-medium text-chart-3">
              {opponent.level}
            </span>
          </div>
        </div>

        {/* Comparison */}
        <div className="rounded-2xl bg-card p-4">
          <p className="mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Comparacion
          </p>
          <div className="flex flex-col gap-3">
            {[
              { icon: Scale, label: "Peso", you: `${user.weight} kg`, them: `${opponent.weight} kg` },
              { icon: Ruler, label: "Altura", you: `${user.height} cm`, them: `${opponent.height} cm` },
              { icon: Award, label: "Victorias", you: `${user.wins}`, them: `${opponent.wins}` },
              { icon: Activity, label: "Ritmo prom.", you: user.avgPace, them: opponent.avgPace },
            ].map((stat, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm font-medium text-primary">{stat.you}</span>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <stat.icon className="h-3.5 w-3.5" />
                  <span className="text-xs">{stat.label}</span>
                </div>
                <span className="text-sm font-medium text-chart-3">{stat.them}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Race Info */}
        <div className="flex gap-3">
          <div className="flex-1 rounded-xl bg-card p-3 text-center">
            <p className="text-xs text-muted-foreground">Ruta</p>
            <p className="mt-1 text-sm font-semibold text-foreground">Parque Central</p>
            <p className="text-xs text-muted-foreground">5 km</p>
          </div>
          <div className="flex-1 rounded-xl bg-accent/10 p-3 text-center">
            <p className="text-xs text-muted-foreground">Pozo</p>
            <p className="mt-1 text-sm font-semibold text-accent">$100</p>
            <p className="text-xs text-muted-foreground">Ganador se lleva todo</p>
          </div>
        </div>

        <div className="mt-auto">
          <Button
            onClick={() => setScreen("race")}
            className="h-14 w-full rounded-xl bg-accent text-accent-foreground font-semibold text-base hover:bg-accent/90"
          >
            {phase === "ready" ? (
              <>
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Iniciar carrera
              </>
            ) : (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Preparando...
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
