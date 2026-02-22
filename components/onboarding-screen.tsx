"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ChevronRight,
  ChevronLeft,
  Zap,
  Shield,
  Users,
  Scale,
  Ruler,
  Calendar,
  Activity,
  CheckCircle2,
} from "lucide-react"

const experienceLevels = [
  { id: "beginner", label: "Principiante", desc: "Menos de 1 ano corriendo" },
  { id: "intermediate", label: "Intermedio", desc: "1-3 anos de experiencia" },
  { id: "advanced", label: "Avanzado", desc: "3-5 anos de experiencia" },
  { id: "elite", label: "Elite", desc: "Mas de 5 anos, competencias" },
]

export function OnboardingScreen() {
  const { setScreen } = useApp()
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({
    weight: "",
    height: "",
    age: "",
    experience: "",
    name: "",
  })

  const totalSteps = 5

  const nextStep = () => {
    if (step < totalSteps - 1) setStep(step + 1)
    else setScreen("home")
  }

  const prevStep = () => {
    if (step > 0) setStep(step - 1)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Progress bar */}
      <div className="flex items-center gap-3 px-6 pt-12 pb-4">
        {step > 0 && (
          <button onClick={prevStep} className="text-muted-foreground" aria-label="Volver">
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        <div className="flex flex-1 gap-1.5">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-secondary"
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">
          {step + 1}/{totalSteps}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6">
        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
              <Zap className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Bienvenido a Quickster
              </h1>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                La plataforma donde tu velocidad se convierte en ganancias. Compite contra corredores de tu nivel y gana premios reales.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <Shield className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">Emparejamiento justo</p>
                  <p className="text-xs text-muted-foreground">Algoritmo basado en datos reales</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <Users className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Competencia real</p>
                  <p className="text-xs text-muted-foreground">Carreras en vivo con GPS verificado</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <Wallet className="h-5 w-5 shrink-0 text-chart-3" />
                <div>
                  <p className="text-sm font-medium text-foreground">Gana dinero real</p>
                  <p className="text-xs text-muted-foreground">Retira tus ganancias al instante</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="flex flex-1 flex-col justify-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{"Como te llamas?"}</h2>
              <p className="mt-1 text-sm text-muted-foreground">Este sera tu nombre en la plataforma</p>
            </div>
            <div>
              <Label htmlFor="name" className="text-muted-foreground">Nombre completo</Label>
              <Input
                id="name"
                placeholder="Ej: Carlos Martinez"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2 h-12 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        )}

        {/* Step 2: Physical data */}
        {step === 2 && (
          <div className="flex flex-1 flex-col justify-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Tus datos fisicos</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Necesarios para un emparejamiento justo
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 rounded-xl bg-card p-4">
                <Scale className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <Label htmlFor="weight" className="text-xs text-muted-foreground">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="72"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="mt-1 h-10 border-0 bg-transparent p-0 text-lg font-semibold text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4">
                <Ruler className="h-5 w-5 text-accent" />
                <div className="flex-1">
                  <Label htmlFor="height" className="text-xs text-muted-foreground">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="178"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="mt-1 h-10 border-0 bg-transparent p-0 text-lg font-semibold text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4">
                <Calendar className="h-5 w-5 text-chart-3" />
                <div className="flex-1">
                  <Label htmlFor="age" className="text-xs text-muted-foreground">Edad</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="28"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="mt-1 h-10 border-0 bg-transparent p-0 text-lg font-semibold text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Experience */}
        {step === 3 && (
          <div className="flex flex-1 flex-col justify-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Nivel de experiencia</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Selecciona el que mejor te describa
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {experienceLevels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setFormData({ ...formData, experience: level.id })}
                  className={`flex items-center gap-3 rounded-xl p-4 text-left transition-all ${
                    formData.experience === level.id
                      ? "bg-primary/10 ring-1 ring-primary"
                      : "bg-card"
                  }`}
                >
                  <Activity
                    className={`h-5 w-5 ${
                      formData.experience === level.id
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{level.label}</p>
                    <p className="text-xs text-muted-foreground">{level.desc}</p>
                  </div>
                  {formData.experience === level.id && (
                    <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Verification */}
        {step === 4 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
              <Shield className="h-10 w-10 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Verificacion de identidad</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Para garantizar competencias justas y pagos seguros, verificamos a todos los usuarios.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <p className="text-sm text-foreground">GPS anti-fraude activo</p>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <p className="text-sm text-foreground">Pagos encriptados y seguros</p>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <p className="text-sm text-foreground">Reglas transparentes y justas</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom button */}
      <div className="px-6 pb-8 pt-4">
        <Button
          onClick={nextStep}
          className="h-14 w-full rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90"
        >
          {step === 0
            ? "Comenzar"
            : step === totalSteps - 1
            ? "Entrar a Quickster"
            : "Continuar"}
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}

function Wallet({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2.5" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  )
}
