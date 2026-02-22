"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Zap, Shield, Users, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const [loading, setLoading] = useState(false)

  async function handleGoogleLogin() {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      console.error("Error signing in:", error.message)
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        {/* Logo */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
          <Zap className="h-10 w-10 text-primary" />
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground text-balance text-center">
          Quickster
        </h1>
        <p className="mt-2 text-center text-muted-foreground leading-relaxed">
          La plataforma donde tu velocidad se convierte en ganancias.
        </p>

        {/* Features */}
        <div className="mt-8 flex w-full flex-col gap-3">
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
            <WalletIcon className="h-5 w-5 shrink-0 text-chart-3" />
            <div>
              <p className="text-sm font-medium text-foreground">Gana dinero real</p>
              <p className="text-xs text-muted-foreground">Retira tus ganancias al instante</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-6 pb-8 pt-4">
        <Button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="h-14 w-full rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 gap-3"
        >
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
          )}
          {loading ? "Conectando..." : "Continuar con Google"}
          {!loading && <ChevronRight className="h-5 w-5" />}
        </Button>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Al continuar, aceptas nuestros terminos de servicio y politica de privacidad.
        </p>
      </div>
    </div>
  )
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2.5" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  )
}
