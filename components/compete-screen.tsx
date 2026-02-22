"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Zap,
  Users,
  Lock,
  MapPin,
  Clock,
  DollarSign,
  Shield,
  ChevronRight,
  Search,
  ArrowLeft,
} from "lucide-react"

const routes = [
  { name: "Parque Central", distance: "5 km", difficulty: "Facil", time: "~25 min" },
  { name: "Ruta Urbana", distance: "3 km", difficulty: "Media", time: "~15 min" },
  { name: "Circuito Elite", distance: "10 km", difficulty: "Dificil", time: "~50 min" },
]

const betAmounts = [10, 25, 50, 100, 250]

export function CompeteScreen() {
  const { setScreen } = useApp()
  const [mode, setMode] = useState<"select" | "public" | "private">("select")
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null)
  const [selectedBet, setSelectedBet] = useState<number | null>(null)
  const [inviteCode, setInviteCode] = useState("")

  if (mode === "select") {
    return (
      <div className="flex min-h-screen flex-col bg-background pb-24">
        <header className="px-5 pt-12 pb-4">
          <h1 className="text-2xl font-bold text-foreground">Competir</h1>
          <p className="text-sm text-muted-foreground">Elige como quieres correr</p>
        </header>

        <div className="flex flex-col gap-4 px-5">
          {/* Quick Match */}
          <button
            onClick={() => setMode("public")}
            className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 p-5 text-left transition-transform active:scale-[0.98]"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/20">
              <Zap className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-lg font-semibold text-foreground">Sala publica</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Emparejamiento automatico con rivales de tu nivel
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>

          {/* Private Room */}
          <button
            onClick={() => setMode("private")}
            className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-accent/15 to-accent/5 p-5 text-left transition-transform active:scale-[0.98]"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/20">
              <Lock className="h-7 w-7 text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-lg font-semibold text-foreground">Sala privada</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Crea una sala e invita a quien quieras con un codigo
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>

          {/* Join with Code */}
          <div className="rounded-2xl bg-card p-5">
            <p className="text-sm font-semibold text-foreground mb-3">Unirse con codigo</p>
            <div className="flex gap-2">
              <Input
                placeholder="Ingresa el codigo"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                className="h-11 bg-secondary border-0 text-foreground placeholder:text-muted-foreground"
              />
              <Button className="h-11 bg-primary text-primary-foreground hover:bg-primary/90 px-5">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Active Rooms */}
          <div>
            <h2 className="mb-3 text-sm font-semibold text-foreground">Salas disponibles</h2>
            <div className="flex flex-col gap-2">
              {[
                { name: "Sala Rapida #281", players: "1/2", bet: "$50", route: "Parque Central - 5km" },
                { name: "Desafio Elite #44", players: "1/2", bet: "$100", route: "Circuito Elite - 10km" },
                { name: "Sprint #892", players: "1/2", bet: "$25", route: "Ruta Urbana - 3km" },
              ].map((room, i) => (
                <button
                  key={i}
                  onClick={() => setScreen("matchmaking")}
                  className="flex items-center justify-between rounded-xl bg-card p-4 text-left transition-colors hover:bg-secondary/50"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{room.name}</p>
                    <p className="text-xs text-muted-foreground">{room.route}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-primary">{room.bet}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {room.players}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <header className="flex items-center gap-3 px-5 pt-12 pb-4">
        <button onClick={() => setMode("select")} className="text-foreground" aria-label="Volver">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-foreground">
            {mode === "public" ? "Sala publica" : "Sala privada"}
          </h1>
          <p className="text-xs text-muted-foreground">Configura tu carrera</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-5 px-5">
        {/* Route Selection */}
        <div>
          <p className="mb-3 text-sm font-semibold text-foreground">Selecciona ruta</p>
          <div className="flex flex-col gap-2">
            {routes.map((route, i) => (
              <button
                key={i}
                onClick={() => setSelectedRoute(i)}
                className={`flex items-center gap-3 rounded-xl p-4 text-left transition-all ${
                  selectedRoute === i
                    ? "bg-primary/10 ring-1 ring-primary"
                    : "bg-card"
                }`}
              >
                <MapPin className={`h-5 w-5 ${selectedRoute === i ? "text-primary" : "text-muted-foreground"}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{route.name}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />{route.distance}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />{route.time}
                    </span>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  route.difficulty === "Facil"
                    ? "bg-accent/10 text-accent"
                    : route.difficulty === "Media"
                    ? "bg-chart-4/10 text-chart-4"
                    : "bg-destructive/10 text-destructive"
                }`}>
                  {route.difficulty}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bet Amount */}
        <div>
          <p className="mb-3 text-sm font-semibold text-foreground">Monto de apuesta</p>
          <div className="flex flex-wrap gap-2">
            {betAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setSelectedBet(amount)}
                className={`flex items-center gap-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                  selectedBet === amount
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground"
                }`}
              >
                <DollarSign className="h-3.5 w-3.5" />
                {amount}
              </button>
            ))}
          </div>
        </div>

        {/* Prize Pool */}
        {selectedBet && (
          <div className="rounded-xl bg-accent/10 p-4 text-center">
            <p className="text-xs text-muted-foreground">Pozo de premios</p>
            <p className="text-2xl font-bold text-accent">${selectedBet * 2}</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Shield className="h-3 w-3" />
              Comision 5% al ganador
            </div>
          </div>
        )}

        <div className="mt-auto pb-4">
          <Button
            onClick={() => setScreen("matchmaking")}
            disabled={selectedRoute === null || selectedBet === null}
            className="h-14 w-full rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 disabled:opacity-40"
          >
            {mode === "public" ? "Buscar rival" : "Crear sala"}
          </Button>
        </div>
      </div>
    </div>
  )
}
