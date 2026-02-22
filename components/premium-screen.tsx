"use client"

import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import {
  Crown,
  ArrowLeft,
  Percent,
  Trophy,
  BarChart3,
  Zap,
  CheckCircle2,
  Star,
} from "lucide-react"

const plans = [
  {
    name: "Mensual",
    price: "$9.99",
    period: "/mes",
    popular: false,
  },
  {
    name: "Anual",
    price: "$79.99",
    period: "/ano",
    popular: true,
    save: "Ahorra 33%",
  },
]

const benefits = [
  { icon: Percent, label: "Comision reducida", desc: "Solo 2% en lugar de 5%" },
  { icon: Trophy, label: "Torneos exclusivos", desc: "Acceso a competencias premium" },
  { icon: BarChart3, label: "Analitica avanzada", desc: "Estadisticas detalladas de rendimiento" },
  { icon: Zap, label: "Matchmaking prioritario", desc: "Encuentra rivales mas rapido" },
]

export function PremiumScreen() {
  const { setScreen } = useApp()

  return (
    <div className="flex min-h-screen flex-col bg-background pb-8">
      <header className="flex items-center gap-3 px-5 pt-12 pb-4">
        <button onClick={() => setScreen("profile")} className="text-foreground" aria-label="Volver">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Premium</h1>
      </header>

      <div className="flex flex-col gap-6 px-5">
        {/* Hero */}
        <div className="flex flex-col items-center rounded-2xl bg-gradient-to-b from-chart-4/15 via-card to-card p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-chart-4/20">
            <Crown className="h-8 w-8 text-chart-4" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-foreground text-balance">
            Lleva tu rendimiento al siguiente nivel
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Desbloquea ventajas exclusivas y maximiza tus ganancias con Quickster Premium.
          </p>
        </div>

        {/* Benefits */}
        <div className="flex flex-col gap-3">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-chart-4/10">
                <benefit.icon className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{benefit.label}</p>
                <p className="text-xs text-muted-foreground">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Plans */}
        <div className="flex flex-col gap-3">
          {plans.map((plan, i) => (
            <button
              key={i}
              className={`relative rounded-2xl p-4 text-left transition-all ${
                plan.popular
                  ? "bg-chart-4/10 ring-1 ring-chart-4"
                  : "bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2.5 left-4 flex items-center gap-1 rounded-full bg-chart-4 px-2.5 py-0.5">
                  <Star className="h-3 w-3 text-background" />
                  <span className="text-[10px] font-bold text-background">POPULAR</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold text-foreground">{plan.name}</p>
                  {plan.save && (
                    <span className="text-xs text-chart-4 font-medium">{plan.save}</span>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-foreground">{plan.price}</p>
                  <p className="text-xs text-muted-foreground">{plan.period}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Features list */}
        <div className="rounded-2xl bg-card p-4">
          <p className="mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Incluye
          </p>
          {[
            "Comision de solo 2%",
            "Torneos con premios mayores",
            "Graficas de rendimiento detalladas",
            "Busqueda de rival prioritaria",
            "Insignia Premium exclusiva",
            "Soporte preferente 24/7",
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-2 py-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-chart-4" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        <Button className="h-14 w-full rounded-xl bg-chart-4 text-background font-semibold text-base hover:bg-chart-4/90">
          Suscribirse ahora
        </Button>

        <p className="text-center text-[11px] text-muted-foreground">
          Cancela cuando quieras. Sin compromisos.
        </p>
      </div>
    </div>
  )
}
