"use client"

import { useState, useEffect, useRef } from "react"
import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Timer,
  Gauge,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react"

export function RaceScreen() {
  const { setScreen } = useApp()
  const [elapsed, setElapsed] = useState(0)
  const [distance, setDistance] = useState(0)
  const [finished, setFinished] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const totalDistance = 5.0
  const pace = distance > 0 ? elapsed / 60 / distance : 0
  const speed = distance > 0 ? (distance / (elapsed / 3600)).toFixed(1) : "0.0"
  const opponentDistance = Math.min(distance * 0.92, totalDistance)
  const progress = (distance / totalDistance) * 100

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1
        if (next >= 1380) {
          setFinished(true)
          if (intervalRef.current) clearInterval(intervalRef.current)
        }
        return next
      })
      setDistance((prev) => {
        const next = Math.min(prev + 0.006 + Math.random() * 0.002, totalDistance)
        if (next >= totalDistance) {
          setFinished(true)
          if (intervalRef.current) clearInterval(intervalRef.current)
        }
        return next
      })
    }, 100)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`
  }

  const formatPace = (p: number) => {
    if (p === 0) return "--:--"
    const min = Math.floor(p)
    const sec = Math.round((p - min) * 60)
    return `${min}:${sec.toString().padStart(2, "0")}`
  }

  if (finished) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-accent/10">
          <Trophy className="h-12 w-12 text-accent" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-foreground">Victoria!</h1>
        <p className="mt-2 text-muted-foreground">Has completado la carrera primero</p>

        <div className="mt-8 grid w-full grid-cols-3 gap-3">
          <div className="rounded-xl bg-card p-3 text-center">
            <p className="text-xs text-muted-foreground">Tiempo</p>
            <p className="mt-1 text-lg font-bold text-foreground">{formatTime(elapsed)}</p>
          </div>
          <div className="rounded-xl bg-card p-3 text-center">
            <p className="text-xs text-muted-foreground">Distancia</p>
            <p className="mt-1 text-lg font-bold text-foreground">{distance.toFixed(2)} km</p>
          </div>
          <div className="rounded-xl bg-card p-3 text-center">
            <p className="text-xs text-muted-foreground">Ritmo</p>
            <p className="mt-1 text-lg font-bold text-foreground">{formatPace(pace)}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-accent/10 p-4 text-center w-full">
          <p className="text-sm text-muted-foreground">Ganancia</p>
          <p className="text-3xl font-bold text-accent">+$95.00</p>
          <p className="mt-1 text-xs text-muted-foreground">Despues de comision del 5%</p>
        </div>

        <div className="mt-6 flex w-full gap-3">
          <Button
            variant="outline"
            onClick={() => setScreen("home")}
            className="flex-1 h-12 border-border text-foreground hover:bg-secondary"
          >
            Inicio
          </Button>
          <Button
            onClick={() => setScreen("compete")}
            className="flex-1 h-12 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Otra carrera
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-destructive" />
          <span className="text-xs font-medium text-destructive uppercase tracking-wider">En vivo</span>
        </div>
        <button onClick={() => setScreen("home")} className="text-muted-foreground" aria-label="Cerrar">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Map placeholder */}
      <div className="relative mx-5 h-56 overflow-hidden rounded-2xl bg-card">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(14,165,233,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(34,197,94,0.1),transparent_50%)]" />
        {/* Grid lines */}
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="var(--border)" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`v-${i}`} x1={`${i * 10}%`} y1="0" x2={`${i * 10}%`} y2="100%" stroke="var(--border)" strokeWidth="0.5" />
          ))}
          {/* Route path */}
          <path
            d="M 30 180 Q 80 40, 160 100 T 320 60"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="8 4"
            opacity="0.6"
          />
          {/* Runner position */}
          <circle cx={30 + progress * 2.9} cy={180 - progress * 1.2} r="6" fill="var(--primary)" className="drop-shadow-[0_0_8px_var(--primary)]" />
          {/* Opponent */}
          <circle cx={30 + (opponentDistance / totalDistance) * 100 * 2.9} cy={180 - (opponentDistance / totalDistance) * 100 * 1.2} r="5" fill="var(--chart-3)" opacity="0.7" />
        </svg>
        {/* Labels */}
        <div className="absolute bottom-3 left-3 flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-full bg-background/80 px-2.5 py-1 text-[10px] backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-foreground font-medium">Tu</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-background/80 px-2.5 py-1 text-[10px] backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-chart-3" />
            <span className="text-foreground font-medium">Rival</span>
          </div>
        </div>
        <div className="absolute top-3 right-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-medium text-accent backdrop-blur-sm flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          Parque Central
        </div>
      </div>

      {/* Timer */}
      <div className="mt-5 text-center">
        <p className="text-5xl font-bold tracking-tight text-foreground font-mono">
          {formatTime(elapsed)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {distance.toFixed(2)} / {totalDistance.toFixed(2)} km
        </p>
      </div>

      {/* Progress bar */}
      <div className="mx-5 mt-4">
        <div className="h-2 rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
          <span>Inicio</span>
          <span>Meta</span>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-5 mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-card p-3 text-center">
          <Timer className="mx-auto h-4 w-4 text-primary" />
          <p className="mt-1.5 text-lg font-bold text-foreground font-mono">{formatPace(pace)}</p>
          <p className="text-[10px] text-muted-foreground">min/km</p>
        </div>
        <div className="rounded-xl bg-card p-3 text-center">
          <Gauge className="mx-auto h-4 w-4 text-accent" />
          <p className="mt-1.5 text-lg font-bold text-foreground font-mono">{speed}</p>
          <p className="text-[10px] text-muted-foreground">km/h</p>
        </div>
        <div className="rounded-xl bg-card p-3 text-center">
          <TrendingUp className="mx-auto h-4 w-4 text-chart-3" />
          <p className="mt-1.5 text-lg font-bold text-foreground font-mono">
            {progress > (opponentDistance / totalDistance) * 100 ? "1ro" : "2do"}
          </p>
          <p className="text-[10px] text-muted-foreground">Posicion</p>
        </div>
      </div>

      {/* Opponent status */}
      <div className="mx-5 mt-5 rounded-xl bg-card p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chart-3/10 text-xs font-bold text-chart-3">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Ana R.</p>
              <p className="text-[10px] text-muted-foreground">Rival</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{opponentDistance.toFixed(2)} km</p>
            <p className="text-[10px] text-muted-foreground">
              {((totalDistance - distance + opponentDistance - totalDistance) * 1000).toFixed(0)}m detras
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
