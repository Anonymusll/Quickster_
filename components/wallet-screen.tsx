"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-state"
import { Button } from "@/components/ui/button"
import {
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Smartphone,
  Building2,
  TrendingUp,
  TrendingDown,
  Trophy,
  Clock,
  Shield,
} from "lucide-react"

const transactions = [
  { type: "win", label: "Victoria vs Ana R.", amount: "+$50.00", date: "Hoy, 14:32", icon: Trophy },
  { type: "deposit", label: "Deposito - Tarjeta", amount: "+$200.00", date: "Hoy, 10:15", icon: ArrowDownLeft },
  { type: "loss", label: "Derrota vs Miguel P.", amount: "-$25.00", date: "Ayer, 18:45", icon: TrendingDown },
  { type: "win", label: "Victoria vs Laura S.", amount: "+$75.00", date: "Hace 2 dias", icon: Trophy },
  { type: "withdraw", label: "Retiro - Banco", amount: "-$300.00", date: "Hace 3 dias", icon: ArrowUpRight },
  { type: "win", label: "Victoria vs Diego M.", amount: "+$100.00", date: "Hace 5 dias", icon: Trophy },
]

export function WalletScreen() {
  const { user } = useApp()
  const [tab, setTab] = useState<"all" | "deposits" | "withdrawals">("all")

  const filtered = transactions.filter((t) => {
    if (tab === "deposits") return t.type === "deposit" || t.type === "win"
    if (tab === "withdrawals") return t.type === "withdraw" || t.type === "loss"
    return true
  })

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <header className="px-5 pt-12 pb-2">
        <h1 className="text-2xl font-bold text-foreground">Billetera</h1>
      </header>

      <div className="flex flex-col gap-5 px-5">
        {/* Balance */}
        <div className="rounded-2xl bg-gradient-to-br from-primary/15 via-card to-accent/10 p-5">
          <p className="text-sm text-muted-foreground">Saldo total</p>
          <p className="mt-1 text-4xl font-bold text-foreground">
            ${user.balance.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
          </p>
          <div className="mt-1 flex items-center gap-1 text-xs text-accent">
            <TrendingUp className="h-3 w-3" />
            +12.5% esta semana
          </div>

          <div className="mt-5 flex gap-3">
            <Button className="flex-1 h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <ArrowDownLeft className="h-4 w-4" />
              Depositar
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-11 rounded-xl border-border text-foreground hover:bg-secondary gap-2"
            >
              <ArrowUpRight className="h-4 w-4" />
              Retirar
            </Button>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <p className="mb-3 text-sm font-semibold text-foreground">Metodos de pago</p>
          <div className="flex gap-2">
            {[
              { icon: CreditCard, label: "Tarjeta", color: "text-primary" },
              { icon: Smartphone, label: "Digital", color: "text-accent" },
              { icon: Building2, label: "Banco", color: "text-chart-3" },
            ].map((method, i) => (
              <button
                key={i}
                className="flex flex-1 flex-col items-center gap-2 rounded-xl bg-card p-3 transition-colors hover:bg-secondary/50"
              >
                <method.icon className={`h-5 w-5 ${method.color}`} />
                <span className="text-xs text-foreground">{method.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center gap-2 rounded-xl bg-accent/5 px-4 py-3">
          <Shield className="h-4 w-4 text-accent" />
          <p className="text-xs text-muted-foreground">Pagos encriptados y protegidos con SSL</p>
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-foreground">Historial</p>
          </div>
          <div className="flex gap-1 mb-3">
            {(["all", "deposits", "withdrawals"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "all" ? "Todo" : t === "deposits" ? "Ingresos" : "Egresos"}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            {filtered.map((tx, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-card p-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    tx.type === "win" ? "bg-accent/10" :
                    tx.type === "deposit" ? "bg-primary/10" :
                    tx.type === "loss" ? "bg-destructive/10" :
                    "bg-chart-3/10"
                  }`}>
                    <tx.icon className={`h-4 w-4 ${
                      tx.type === "win" ? "text-accent" :
                      tx.type === "deposit" ? "text-primary" :
                      tx.type === "loss" ? "text-destructive" :
                      "text-chart-3"
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{tx.label}</p>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {tx.date}
                    </div>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${
                  tx.amount.startsWith("+") ? "text-accent" : "text-destructive"
                }`}>
                  {tx.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
